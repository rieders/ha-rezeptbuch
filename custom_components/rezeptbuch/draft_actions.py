"""Asynchrone Aktionen an Entwürfen und Rezepten, die Bilddateien betreffen.

Bilddateien werden erst nach dem Commit gelöscht und nur, wenn die Datenbank
nicht mehr auf sie verweist (Quellfoto und Titelbild können dieselbe Datei sein).
"""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.core import HomeAssistant

from .const import IMAGE_COVER
from .db import Database, NotFoundError
from .db.drafts import confirm_draft, draft_image_paths, get_draft, set_draft_pages, update_draft
from .db.recipes import _require_recipe, add_image, list_images
from .errors import InvalidImage
from .images import async_delete_unreferenced, async_make_cover
from .models import ValidationError
from .storage import Storage

_LOGGER = logging.getLogger(__name__)


async def async_confirm_draft(
    hass: HomeAssistant,
    db: Database,
    storage: Storage,
    draft_id: int,
    overrides: dict[str, Any] | None = None,
    *,
    user_id: str | None = None,
    allow_duplicate: bool = False,
) -> dict[str, Any]:
    """Entwurf übernehmen. Ist ein Quellfoto als Titelbild gewählt (oder automatisch das erste),

    wird dafür eine verkleinerte Kopie angelegt – die Liste lädt dann keine Originalfotos.
    """
    draft = await db.run(get_draft, draft_id)
    overrides = dict(overrides or {})
    data = {**draft["data"], **overrides}
    pages = draft["image_paths"]
    image = data.get("image")
    if not image and not data.get("no_cover") and pages:
        image = pages[0]
    if image and image in pages:
        try:
            cover = await async_make_cover(hass, storage, image)
        except InvalidImage as err:
            _LOGGER.warning("Rezeptbuch: Titelbild konnte nicht erzeugt werden: %s", err)
        else:
            await db.run(update_draft, draft_id, {"image": cover})
            overrides["image"] = cover
    return await db.run(confirm_draft, draft_id, overrides or None, user_id=user_id, allow_duplicate=allow_duplicate)


async def async_set_draft_cover(
    hass: HomeAssistant,
    db: Database,
    storage: Storage,
    draft_id: int,
    path: str | None,
    box: list[float] | None = None,
) -> dict[str, Any]:
    """Titelbild eines Entwurfs wählen (None = kein Bild), optional als Ausschnitt."""
    draft = await db.run(get_draft, draft_id)
    allowed = draft_image_paths(draft)
    old = draft["data"].get("image")
    if path is None:
        new, changes = None, {"image": None, "no_cover": True}
    else:
        if path not in allowed:
            raise ValidationError("Das Rezeptbild muss eines der Bilder dieses Entwurfs sein")
        new = await async_make_cover(hass, storage, path, box) if box is not None else path
        changes = {"image": new, "no_cover": False}
    try:
        result = await db.run(update_draft, draft_id, changes)
    except Exception:
        if new and new != path:
            await async_delete_unreferenced(hass, db, storage, [new])
        raise
    if old and old != new and old not in draft["image_paths"]:
        await async_delete_unreferenced(hass, db, storage, [old])
    return result


async def async_attach_draft_cover(
    hass: HomeAssistant, db: Database, storage: Storage, draft_id: int, new_path: str
) -> dict[str, Any]:
    """Hochgeladenes Bild als Titelbild eines Entwurfs setzen."""
    draft = await db.run(get_draft, draft_id)
    old = draft["data"].get("image")
    try:
        result = await db.run(update_draft, draft_id, {"image": new_path, "no_cover": False})
    except Exception:
        await async_delete_unreferenced(hass, db, storage, [new_path])
        raise
    if old and old not in draft["image_paths"]:
        await async_delete_unreferenced(hass, db, storage, [old])
    return result


async def async_set_draft_pages(
    hass: HomeAssistant, db: Database, storage: Storage, draft_id: int, paths: list[str]
) -> dict[str, Any]:
    """Seiten eines Foto-Entwurfs umsortieren oder entfernen (entfernte Dateien werden gelöscht)."""
    draft, removed = await db.run(set_draft_pages, draft_id, paths)
    await async_delete_unreferenced(hass, db, storage, removed)
    return draft


def _set_recipe_cover(conn, recipe_id: int, path: str | None) -> str | None:
    recipe = _require_recipe(conn, recipe_id)
    old = recipe["image"]
    conn.execute("DELETE FROM recipe_images WHERE recipe_id = ? AND kind = ?", (recipe_id, IMAGE_COVER))
    if path:
        add_image(conn, recipe_id, path, IMAGE_COVER)
    else:
        conn.execute("UPDATE recipes SET image = NULL WHERE id = ?", (recipe_id,))
    return old


async def async_set_recipe_cover(
    hass: HomeAssistant,
    db: Database,
    storage: Storage,
    recipe_id: int,
    *,
    source: str | None = None,
    box: list[float] | None = None,
    uploaded: str | None = None,
) -> str | None:
    """Titelbild eines Rezepts setzen.

    source: Pfad eines Bildes dieses Rezepts (Kopie bzw. Ausschnitt wird neues Titelbild),
    uploaded: bereits gespeicherte neue Datei, beides None: Titelbild entfernen.
    Gibt den neuen Pfad zurück.
    """
    new: str | None = uploaded
    if source is not None:
        images = await db.run(list_images, recipe_id)
        recipe = await db.run(_require_recipe, recipe_id)
        known = {i["path"] for i in images} | ({recipe["image"]} if recipe["image"] else set())
        if source not in known:
            raise NotFoundError("Das Bild gehört nicht zu diesem Rezept")
        new = await async_make_cover(hass, storage, source, box)
    try:
        old = await db.run(_set_recipe_cover, recipe_id, new)
    except Exception:
        if new:
            await async_delete_unreferenced(hass, db, storage, [new])
        raise
    if old and old != new:
        await async_delete_unreferenced(hass, db, storage, [old])
    return new
