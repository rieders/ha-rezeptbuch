// Zugriff auf die Rezeptbuch-WebSocket-Befehle und den Foto-Upload.
import type {
  ApiError,
  Box,
  CategoryTree,
  Draft,
  HomeAssistant,
  PanelInfo,
  Recipe,
  RecipeSummary,
  VersionDiff,
} from "./types";

export interface ListQuery {
  query?: string;
  category_id?: number | null;
  include_subcategories?: boolean;
  uncategorized?: boolean;
  tags?: string[];
  min_stars?: number | null;
  never_cooked?: boolean;
  not_cooked_days?: number | null;
  sort?: string;
  limit?: number;
  offset?: number;
}

export interface VersionInput {
  label?: string | null;
  change_note?: string | null;
  servings: number | null;
  servings_unit: string | null;
  prep_time: number | null;
  cook_time: number | null;
  total_time: number | null;
  ingredient_lines: string[];
  steps: { text: string; timer_seconds: number | null; group?: string | null }[];
  cook_log_id?: number | null;
  make_default?: boolean;
}

export type ImportResult =
  | { status: "draft"; draft: Draft }
  | { status: "duplicate"; recipe_id: number; title: string; source_url: string };

export function toApiError(err: unknown): ApiError {
  if (err && typeof err === "object") {
    const e = err as { code?: unknown; message?: unknown };
    return { code: String(e.code ?? "unknown_error"), message: String(e.message ?? "") };
  }
  return { code: "unknown_error", message: String(err) };
}

export class Api {
  /** Getter statt fester Referenz: HA liefert bei jeder Zustandsänderung ein neues hass-Objekt. */
  constructor(private readonly getHass: () => HomeAssistant) {}

  private get hass(): HomeAssistant {
    return this.getHass();
  }

  /** async: auch ein fehlendes hass-Objekt wird zu einer abgelehnten Promise statt einer Ausnahme. */
  private async ws<T>(type: string, data: Record<string, unknown> = {}): Promise<T> {
    return this.hass.callWS<T>({ type: `rezeptbuch/${type}`, ...data });
  }

  info() {
    return this.ws<PanelInfo>("info");
  }
  list(q: ListQuery) {
    const data: Record<string, unknown> = { ...q };
    for (const k of Object.keys(data)) if (data[k] === undefined || data[k] === "" || data[k] === null) delete data[k];
    return this.ws<{ total: number; items: RecipeSummary[] }>("recipes/list", data);
  }
  recipe(recipeId: number, versionId?: number | null, servings?: number | null) {
    return this.ws<Recipe>("recipe/get", {
      recipe_id: recipeId,
      ...(versionId ? { version_id: versionId } : {}),
      ...(servings ? { servings } : {}),
    });
  }
  diff(oldVersionId: number, newVersionId: number) {
    return this.ws<VersionDiff>("recipe/diff", { old_version_id: oldVersionId, new_version_id: newVersionId });
  }
  setDefaultVersion(recipeId: number, versionId: number) {
    return this.ws("recipe/set_default_version", { recipe_id: recipeId, version_id: versionId });
  }
  rate(recipeId: number, stars: number | null, comment: string, cooked: boolean, versionId?: number) {
    return this.ws<{ cook_log_id: number }>("recipe/rate", {
      recipe_id: recipeId,
      stars,
      comment: comment || null,
      cooked,
      ...(versionId ? { version_id: versionId } : {}),
    });
  }
  annotate(
    recipeId: number,
    text: string,
    target?: { type: "ingredient" | "step"; index: number; versionId: number } | null,
  ) {
    return this.ws("recipe/annotate", {
      recipe_id: recipeId,
      text,
      ...(target ? { target_type: target.type, target_index: target.index, version_id: target.versionId } : {}),
    });
  }
  deleteAnnotation(annotationId: number) {
    return this.ws("annotation/delete", { annotation_id: annotationId });
  }
  updateRecipe(recipeId: number, changes: { title?: string; description?: string; category_ids?: number[]; tags?: string[] }) {
    return this.ws("recipe/update", { recipe_id: recipeId, ...changes });
  }
  saveVersion(recipeId: number, data: VersionInput) {
    return this.ws<{ version_id: number }>("recipe/save_version", { recipe_id: recipeId, ...data });
  }
  resetOriginal(recipeId: number) {
    return this.ws("recipe/reset_original", { recipe_id: recipeId });
  }
  deleteVersion(versionId: number) {
    return this.ws("version/delete", { version_id: versionId });
  }
  createCategory(name: string, parentId: number | null, icon?: string | null, color?: string | null) {
    return this.ws<{ category_id: number }>("category/create", {
      name,
      parent_id: parentId,
      ...(icon ? { icon } : {}),
      ...(color ? { color } : {}),
    });
  }
  updateCategory(categoryId: number, changes: { name?: string; icon?: string; color?: string }) {
    return this.ws("category/update", { category_id: categoryId, ...changes });
  }
  moveCategory(categoryId: number, parentId: number | null, position: number | null) {
    return this.ws("category/move", { category_id: categoryId, parent_id: parentId, position });
  }
  deleteCategory(categoryId: number) {
    return this.ws<{ moved_recipes?: number }>("category/delete", { category_id: categoryId });
  }
  deleteRecipe(recipeId: number) {
    return this.ws("recipe/delete", { recipe_id: recipeId });
  }
  categories() {
    return this.ws<CategoryTree>("categories");
  }
  tags() {
    return this.ws<{ tags: { name: string; count: number }[] }>("tags");
  }
  drafts() {
    return this.ws<{ drafts: Draft[] }>("drafts");
  }
  draft(draftId: number) {
    return this.ws<Draft>("draft/get", { draft_id: draftId });
  }
  updateDraft(draftId: number, changes: Record<string, unknown>) {
    return this.ws<Draft>("draft/update", { draft_id: draftId, ...changes });
  }
  confirmDraft(draftId: number, allowDuplicate = false) {
    return this.ws<{ recipe_id: number }>("draft/confirm", { draft_id: draftId, allow_duplicate: allowDuplicate });
  }
  discardDraft(draftId: number) {
    return this.ws("draft/discard", { draft_id: draftId });
  }
  importUrl(url: string, allowDuplicate = false) {
    return this.ws<ImportResult>("import/url", { url, allow_duplicate: allowDuplicate });
  }
  addToShoppingList(recipeId: number, servings?: number | null) {
    return this.ws<{ items: string[] }>("shopping/add", { recipe_id: recipeId, ...(servings ? { servings } : {}) });
  }

  createDraft() {
    return this.ws<Draft>("draft/create");
  }
  recognize(draftId: number) {
    return this.ws<Draft>("draft/recognize", { draft_id: draftId });
  }
  setPages(draftId: number, paths: string[]) {
    return this.ws<Draft>("draft/pages", { draft_id: draftId, paths });
  }
  setDraftCover(draftId: number, path: string | null, crop?: Box | null) {
    return this.ws<Draft>("draft/set_cover", { draft_id: draftId, path, ...(crop ? { crop } : {}) });
  }
  setRecipeCover(recipeId: number, path: string | null, crop?: Box | null) {
    return this.ws<{ image_url: string | null }>("recipe/set_cover", {
      recipe_id: recipeId,
      path,
      ...(crop ? { crop } : {}),
    });
  }

  /** Fotos (bereits verkleinert) sofort speichern: neuer Foto-Entwurf bzw. weitere Seiten. */
  async uploadDraftPhotos(photos: Blob[], draftId?: number | null): Promise<Draft> {
    const form = new FormData();
    if (draftId) form.append("draft_id", String(draftId));
    photos.forEach((blob, i) => form.append("photo", blob, `seite-${i + 1}.jpg`));
    const body = await this.post<{ draft: Draft }>("/api/rezeptbuch/draft/photo", form);
    return body.draft;
  }

  /** Eigenes Titelbild (Entwurf/Rezept) oder Foto vom Ergebnis hochladen. */
  uploadImage(target: "draft_cover" | "recipe_cover" | "cook_photo", id: number, photo: Blob) {
    const form = new FormData();
    form.append("target", target);
    form.append("id", String(id));
    form.append("photo", photo, "bild.jpg");
    return this.post<{ path: string; url: string | null; draft?: Draft }>("/api/rezeptbuch/upload", form);
  }

  private async post<T>(path: string, form: FormData): Promise<T> {
    let response: Response;
    if (this.hass.fetchWithAuth) {
      response = await this.hass.fetchWithAuth(path, { method: "POST", body: form });
    } else {
      const token = this.hass.auth?.accessToken ?? this.hass.auth?.data?.access_token ?? "";
      response = await fetch(path, { method: "POST", body: form, headers: { Authorization: `Bearer ${token}` } });
    }
    const body = (await response.json().catch(() => ({}))) as Record<string, unknown>;
    if (!response.ok) {
      throw { code: body.code ?? `http_${response.status}`, message: body.message ?? response.statusText };
    }
    return body as unknown as T;
  }
}
