"""Authentifizierte HTTP-Views: Bilder ausliefern, Fotos hochladen.

Bilder: GET /api/rezeptbuch/image/<pfad>
  requires_auth=True – das Panel bekommt per WebSocket mit HAs eigenem
  async_sign_path signierte URLs (authSig, 24 h gültig), weil <img> keinen
  Authorization-Header mitschicken kann.
Fotos: POST /api/rezeptbuch/draft/photo (multipart, Feld "photo" mehrfach, optional
  "draft_id") → speichert sofort und legt einen Foto-Entwurf an bzw. hängt Seiten an.
  Die KI-Erkennung startet das Panel danach per WebSocket (rezeptbuch/draft/recognize).
Bild: POST /api/rezeptbuch/upload (multipart, "target" = draft_cover | recipe_cover |
  cook_photo, "id", ein "photo") → eigenes Titelbild bzw. Foto vom Ergebnis.
Alt: POST /api/rezeptbuch/import/photo → Hochladen und Erkennen in einem Schritt.
"""

from __future__ import annotations

from http import HTTPStatus
import logging
import mimetypes
from typing import Any

from aiohttp import BodyPartReader, web
from homeassistant.components.http import KEY_HASS, KEY_HASS_USER, HomeAssistantView
from homeassistant.components.http.const import KEY_HASS_REFRESH_TOKEN_ID
from homeassistant.core import HomeAssistant, callback

from .api_format import Signer
from .const import DOMAIN
from .db import DatabaseError, NotFoundError, ratings
from .draft_actions import async_attach_draft_cover, async_set_recipe_cover
from .errors import AiTaskFailed, FetchFailed, RezeptbuchError
from .images import MAX_IMAGE_BYTES, async_delete_unreferenced, async_store_image
from .importer.photo import MAX_PHOTOS, async_add_photos, async_create_photo_draft, async_import_photos
from .models import ValidationError
from .runtime import async_get_runtime

_LOGGER = logging.getLogger(__name__)

IMAGE_URL = f"/api/{DOMAIN}/image/{{path:.+}}"
UPLOAD_URL = f"/api/{DOMAIN}/import/photo"
DRAFT_PHOTO_URL = f"/api/{DOMAIN}/draft/photo"
IMAGE_UPLOAD_URL = f"/api/{DOMAIN}/upload"
UPLOAD_TARGETS = ("draft_cover", "recipe_cover", "cook_photo")


def _error(status: HTTPStatus, code: str, message: str, placeholders: dict[str, str] | None = None) -> web.Response:
    return web.json_response({"code": code, "message": message, "placeholders": placeholders or {}}, status=status)


class _UploadError(Exception):
    def __init__(self, response: web.Response) -> None:
        super().__init__()
        self.response = response


async def _read_multipart(request: web.Request, max_photos: int) -> tuple[dict[str, str], list[bytes]]:
    """Textfelder und Fotos (Feld "photo") aus einem multipart-Upload lesen."""
    fields: dict[str, str] = {}
    photos: list[bytes] = []
    try:
        reader = await request.multipart()
        while (part := await reader.next()) is not None:
            if not isinstance(part, BodyPartReader):
                continue
            if part.name == "photo":
                if len(photos) >= max_photos:
                    raise _UploadError(_error(HTTPStatus.BAD_REQUEST, "no_photos", f"Höchstens {max_photos} Fotos"))
                data = bytearray()
                while chunk := await part.read_chunk(64 * 1024):
                    data.extend(chunk)
                    if len(data) > MAX_IMAGE_BYTES:
                        raise _UploadError(
                            _error(HTTPStatus.REQUEST_ENTITY_TOO_LARGE, "invalid_image", "Foto ist zu groß")
                        )
                photos.append(bytes(data))
            elif part.name:
                fields[part.name] = (await part.read(decode=True)).decode("utf-8", "replace")[:200]
    except (ValueError, AssertionError) as err:
        raise _UploadError(_error(HTTPStatus.BAD_REQUEST, "invalid_input", f"Ungültige Anfrage: {err}")) from err
    return fields, photos


def _domain_error(err: Exception) -> web.Response:
    if isinstance(err, RezeptbuchError):
        status = HTTPStatus.BAD_GATEWAY if isinstance(err, (AiTaskFailed, FetchFailed)) else HTTPStatus.BAD_REQUEST
        return _error(status, err.translation_key, str(err), err.placeholders)
    if isinstance(err, NotFoundError):
        return _error(HTTPStatus.NOT_FOUND, "not_found", str(err))
    return _error(HTTPStatus.BAD_REQUEST, "invalid_input", str(err))


def _int_field(fields: dict[str, str], name: str) -> int | None:
    value = fields.get(name, "").strip()
    if not value:
        return None
    try:
        return int(value)
    except ValueError as err:
        raise _UploadError(_error(HTTPStatus.BAD_REQUEST, "invalid_input", f"Ungültiges Feld {name}")) from err


class RezeptbuchImageView(HomeAssistantView):
    """Liefert gespeicherte Rezeptbilder (nur angemeldet bzw. mit signierter URL)."""

    url = IMAGE_URL
    name = f"api:{DOMAIN}:image"
    requires_auth = True

    async def get(self, request: web.Request, path: str) -> web.StreamResponse:
        """Bild ausliefern."""
        hass: HomeAssistant = request.app[KEY_HASS]
        runtime = async_get_runtime(hass)
        if runtime is None:
            return _error(HTTPStatus.SERVICE_UNAVAILABLE, "not_loaded", "Rezeptbuch ist nicht geladen")
        try:
            file_path = runtime.storage.image_path(path)
        except ValueError:
            return _error(HTTPStatus.NOT_FOUND, "not_found", "Bild nicht gefunden")
        if not await hass.async_add_executor_job(file_path.is_file):
            return _error(HTTPStatus.NOT_FOUND, "not_found", "Bild nicht gefunden")
        content_type = mimetypes.guess_type(file_path.name)[0] or "application/octet-stream"
        if not content_type.startswith("image/"):
            return _error(HTTPStatus.NOT_FOUND, "not_found", "Bild nicht gefunden")
        return web.FileResponse(
            file_path,
            headers={
                "Content-Type": content_type,
                "Cache-Control": "private, max-age=86400",
                "X-Content-Type-Options": "nosniff",
            },
        )


class RezeptbuchPhotoUploadView(HomeAssistantView):
    """Foto-Import aus dem Panel (Datei oder Kamera)."""

    url = UPLOAD_URL
    name = f"api:{DOMAIN}:import_photo"
    requires_auth = True

    async def post(self, request: web.Request) -> web.Response:
        """Fotos entgegennehmen und Entwurf erzeugen."""
        hass: HomeAssistant = request.app[KEY_HASS]
        runtime = async_get_runtime(hass)
        if runtime is None:
            return _error(HTTPStatus.SERVICE_UNAVAILABLE, "not_loaded", "Rezeptbuch ist nicht geladen")
        user = request[KEY_HASS_USER]
        photos: list[bytes] = []
        try:
            reader = await request.multipart()
            while (part := await reader.next()) is not None:
                if not isinstance(part, BodyPartReader) or part.name != "photo":
                    continue
                if len(photos) >= MAX_PHOTOS:
                    return _error(HTTPStatus.BAD_REQUEST, "no_photos", f"Höchstens {MAX_PHOTOS} Fotos")
                data = bytearray()
                while chunk := await part.read_chunk(64 * 1024):
                    data.extend(chunk)
                    if len(data) > MAX_IMAGE_BYTES:
                        return _error(HTTPStatus.REQUEST_ENTITY_TOO_LARGE, "invalid_image", "Foto ist zu groß")
                photos.append(bytes(data))
        except (ValueError, AssertionError) as err:
            return _error(HTTPStatus.BAD_REQUEST, "invalid_input", f"Ungültige Anfrage: {err}")

        try:
            result = await async_import_photos(
                hass,
                runtime.db,
                runtime.storage,
                photos,
                user_id=user.id,
                ai_task_entity=runtime.ai_task_entity,
            )
        except RezeptbuchError as err:
            status = HTTPStatus.BAD_GATEWAY if isinstance(err, (AiTaskFailed, FetchFailed)) else HTTPStatus.BAD_REQUEST
            return _error(status, err.translation_key, str(err), err.placeholders)

        from .websocket_api import _draft_view

        refresh_token_id = request.get(KEY_HASS_REFRESH_TOKEN_ID)
        payload: dict[str, Any] = {
            "status": "draft",
            "draft": _draft_view(result["draft"], Signer(hass, refresh_token_id)),
        }
        return web.json_response(payload)


class RezeptbuchDraftPhotoView(HomeAssistantView):
    """Fotos sofort speichern: neuer Foto-Entwurf oder weitere Seiten für einen vorhandenen."""

    url = DRAFT_PHOTO_URL
    name = f"api:{DOMAIN}:draft_photo"
    requires_auth = True

    async def post(self, request: web.Request) -> web.Response:
        """Fotos entgegennehmen."""
        hass: HomeAssistant = request.app[KEY_HASS]
        runtime = async_get_runtime(hass)
        if runtime is None:
            return _error(HTTPStatus.SERVICE_UNAVAILABLE, "not_loaded", "Rezeptbuch ist nicht geladen")
        user = request[KEY_HASS_USER]
        try:
            fields, photos = await _read_multipart(request, MAX_PHOTOS)
            draft_id = _int_field(fields, "draft_id")
        except _UploadError as err:
            return err.response
        try:
            if draft_id is None:
                draft_id = await async_create_photo_draft(hass, runtime.db, runtime.storage, photos, user_id=user.id)
            else:
                await async_add_photos(hass, runtime.db, runtime.storage, draft_id, photos)
            from .db.drafts import get_draft

            draft = await runtime.db.run(get_draft, draft_id)
        except (RezeptbuchError, DatabaseError, ValidationError) as err:
            return _domain_error(err)

        from .websocket_api import _draft_view

        signer = Signer(hass, request.get(KEY_HASS_REFRESH_TOKEN_ID))
        return web.json_response({"status": "draft", "draft": _draft_view(draft, signer)})


class RezeptbuchImageUploadView(HomeAssistantView):
    """Eigenes Titelbild (Entwurf/Rezept) oder Foto vom Ergebnis (Kochprotokoll) hochladen."""

    url = IMAGE_UPLOAD_URL
    name = f"api:{DOMAIN}:upload"
    requires_auth = True

    async def post(self, request: web.Request) -> web.Response:
        """Bild speichern und zuordnen."""
        hass: HomeAssistant = request.app[KEY_HASS]
        runtime = async_get_runtime(hass)
        if runtime is None:
            return _error(HTTPStatus.SERVICE_UNAVAILABLE, "not_loaded", "Rezeptbuch ist nicht geladen")
        user = request[KEY_HASS_USER]
        try:
            fields, photos = await _read_multipart(request, 1)
            target = fields.get("target", "")
            target_id = _int_field(fields, "id")
        except _UploadError as err:
            return err.response
        if target not in UPLOAD_TARGETS or target_id is None:
            return _error(HTTPStatus.BAD_REQUEST, "invalid_input", "Ziel fehlt")
        if not photos:
            return _error(HTTPStatus.BAD_REQUEST, "no_photos", "Kein Bild")
        db, storage = runtime.db, runtime.storage
        signer = Signer(hass, request.get(KEY_HASS_REFRESH_TOKEN_ID))
        try:
            if target == "cook_photo":
                entry = await db.run(ratings.get_cook_log, target_id)
                if entry["user_id"] != user.id and not user.is_admin:
                    return _error(HTTPStatus.FORBIDDEN, "unauthorized", "Nur eigene Einträge")
            path = await async_store_image(hass, storage, photos[0])
            if target == "draft_cover":
                from .websocket_api import _draft_view

                draft = await async_attach_draft_cover(hass, db, storage, target_id, path)
                return web.json_response({"path": path, "url": signer.url(path), "draft": _draft_view(draft, signer)})
            if target == "recipe_cover":
                await async_set_recipe_cover(hass, db, storage, target_id, uploaded=path)
            else:

                def _set_photo(conn) -> str | None:
                    old = ratings.get_cook_log(conn, target_id).get("photo")
                    ratings.update_cook_log(conn, target_id, photo=path)
                    return old

                try:
                    old = await db.run(_set_photo)
                except Exception:
                    await async_delete_unreferenced(hass, db, storage, [path])
                    raise
                if old:
                    await async_delete_unreferenced(hass, db, storage, [old])
        except (RezeptbuchError, DatabaseError, ValidationError) as err:
            return _domain_error(err)
        return web.json_response({"path": path, "url": signer.url(path)})


@callback
def async_register_views(hass: HomeAssistant) -> None:
    """Views einmalig registrieren (HA kennt kein Abmelden; ohne Runtime → 503)."""
    hass.http.register_view(RezeptbuchImageView())
    hass.http.register_view(RezeptbuchPhotoUploadView())
    hass.http.register_view(RezeptbuchDraftPhotoView())
    hass.http.register_view(RezeptbuchImageUploadView())
