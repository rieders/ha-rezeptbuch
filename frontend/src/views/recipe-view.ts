import {
  mdiArrowLeft,
  mdiCartPlus,
  mdiChefHat,
  mdiCommentPlusOutline,
  mdiCrop,
  mdiPencil,
  mdiRestore,
  mdiTagMultipleOutline,
  mdiDelete,
  mdiImageEdit,
  mdiImagePlus,
  mdiImageRemove,
  mdiClose,
  mdiMinus,
  mdiOpenInNew,
  mdiPlus,
  mdiTimerOutline,
} from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";
import "../components/rb-category-picker";
import "../components/rb-cropper";
import "../components/rb-icon";
import "../components/rb-lightbox";
import "../components/rb-stars";
import type { PanelContext } from "../context";
import { formatClock, formatDate, formatMinutes, formatNumber } from "../format";
import { errorText } from "../i18n";
import { splitTags } from "../format";
import { pathTo } from "../categories";
import { downscale } from "../image";
import { listFilter } from "../list-filter";
import { dialogStyles, shared } from "../styles";
import { timerStore } from "../timers";
import type { Annotation, Box, CategoryTree, Recipe, RecipeImage, VersionDiff } from "../types";
import "./diff-view";

export class RbRecipeView extends LitElement {
  static override properties = {
    ctx: { attribute: false },
    recipeId: { type: Number },
    _recipe: { state: true },
    _versionId: { state: true },
    _servings: { state: true },
    _checked: { state: true },
    _diff: { state: true },
    _showDiff: { state: true },
    _error: { state: true },
    _stars: { state: true },
    _cooked: { state: true },
    _comment: { state: true },
    _note: { state: true },
    _confirmDelete: { state: true },
    _busy: { state: true },
    _lightbox: { state: true },
    _coverDialog: { state: true },
    _coverPick: { state: true },
    _crop: { state: true },
    _noteTarget: { state: true },
    _noteText: { state: true },
    _catDialog: { state: true },
    _tree: { state: true },
    _catSel: { state: true },
    _tagText: { state: true },
    _ratingPhoto: { state: true },
  };
  declare ctx: PanelContext;
  declare recipeId: number;
  declare _recipe: Recipe | null;
  declare _versionId: number | null;
  declare _servings: number | null;
  declare _checked: Set<number>;
  declare _diff: VersionDiff | null;
  declare _showDiff: boolean;
  declare _error: string;
  declare _stars: number | null;
  declare _cooked: boolean;
  declare _comment: string;
  declare _note: string;
  declare _confirmDelete: boolean;
  declare _busy: boolean;
  declare _lightbox: { images: { url: string | null; label?: string }[]; index: number } | null;
  declare _coverDialog: boolean;
  declare _coverPick: RecipeImage | null;
  declare _crop: RecipeImage | null;
  declare _noteTarget: { type: "ingredient" | "step"; index: number } | null;
  declare _noteText: string;
  declare _catDialog: boolean;
  declare _tree: CategoryTree | null;
  declare _catSel: number[];
  declare _tagText: string;
  declare _ratingPhoto: File | null;

  constructor() {
    super();
    this._recipe = null;
    this._versionId = null;
    this._servings = null;
    this._checked = new Set();
    this._diff = null;
    this._showDiff = false;
    this._error = "";
    this._stars = null;
    this._cooked = true;
    this._comment = "";
    this._note = "";
    this._confirmDelete = false;
    this._busy = false;
    this._lightbox = null;
    this._coverDialog = false;
    this._coverPick = null;
    this._crop = null;
    this._noteTarget = null;
    this._noteText = "";
    this._catDialog = false;
    this._tree = null;
    this._catSel = [];
    this._tagText = "";
    this._ratingPhoto = null;
  }

  override updated(changed: Map<string, unknown>): void {
    if (changed.has("recipeId")) {
      this._versionId = null;
      this._servings = null;
      this._checked = new Set();
      this._showDiff = false;
      void this.load();
    }
  }

  /** Lädt (und signiert Bild-URLs neu) – bei jeder Anzeige. */
  private async load() {
    this._error = "";
    try {
      this._recipe = await this.ctx.api.recipe(this.recipeId, this._versionId, this._servings);
      if (this._showDiff) await this.loadDiff();
    } catch (err) {
      this._error = errorText(this.ctx.t, this.ctx.fail(err));
    }
  }

  private async loadDiff() {
    const r = this._recipe;
    const original = r?.versions.find((v) => v.is_original);
    if (!r || !original) return;
    this._diff = await this.ctx.api.diff(original.id, r.version.id);
  }

  private changeServings(delta: number) {
    const r = this._recipe;
    if (!r) return;
    const current = r.version.data.servings ?? r.version.original_servings ?? 1;
    const step = current < 2 ? 0.5 : 1;
    const next = Math.max(0.5, Math.min(500, current + delta * step));
    this.setServings(next);
  }

  private setServings(value: number) {
    if (!Number.isFinite(value) || value <= 0) return;
    this._servings = value;
    void this.load();
  }

  private toggle(index: number) {
    const next = new Set(this._checked);
    if (next.has(index)) next.delete(index);
    else next.add(index);
    this._checked = next;
  }

  private async run(action: () => Promise<unknown>, success?: string) {
    this._busy = true;
    try {
      await action();
      if (success) this.ctx.toast(success);
    } catch (err) {
      this.ctx.toast(errorText(this.ctx.t, this.ctx.fail(err)));
    } finally {
      this._busy = false;
    }
  }

  private sourcePhotos(r: Recipe): RecipeImage[] {
    return r.images.filter((i) => i.kind === "source_photo").sort((a, b) => a.position - b.position);
  }

  private async setCover(path: string | null, crop?: Box) {
    const r = this._recipe;
    if (!r) return;
    await this.run(async () => {
      await this.ctx.api.setRecipeCover(r.id, path, crop);
      this._coverDialog = false;
      await this.load();
    }, this.ctx.t("recipe.cover_saved"));
  }

  private async uploadCover(e: Event) {
    const r = this._recipe;
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = "";
    if (!r || !file) return;
    await this.run(async () => {
      await this.ctx.api.uploadImage("recipe_cover", r.id, await downscale(file));
      this._coverDialog = false;
      await this.load();
    }, this.ctx.t("recipe.cover_saved"));
  }

  static override styles = [
    shared,
    dialogStyles,
    css`
      .top {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 12px;
      }
      .top h1 {
        margin: 0;
        flex: 1;
      }
      .hero {
        width: 100%;
        max-height: 360px;
        object-fit: cover;
        border-radius: var(--ha-card-border-radius, 12px);
        margin-bottom: 12px;
      }
      .layout {
        display: grid;
        grid-template-columns: minmax(260px, 1fr) 2fr;
        gap: 16px;
        align-items: start;
      }
      @media (max-width: 860px) {
        .layout {
          grid-template-columns: 1fr;
        }
      }
      .stepper {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .stepper input {
        width: 80px;
        text-align: center;
      }
      ul.ingredients {
        list-style: none;
        padding: 0;
        margin: 0;
      }
      ul.ingredients li {
        display: flex;
        gap: 10px;
        align-items: flex-start;
        min-height: 44px;
        padding: 8px 0;
        border-bottom: 1px solid var(--divider-color);
        cursor: pointer;
      }
      ul.ingredients li.done span.txt {
        text-decoration: line-through;
        opacity: 0.55;
      }
      ul.ingredients input {
        width: 22px;
        min-height: 22px;
        margin-top: 2px;
      }
      .qty {
        font-weight: 500;
        white-space: nowrap;
      }
      ul.ingredients li.group {
        cursor: default;
        border: none;
        min-height: 0;
        padding: 0;
      }
      .group {
        margin: 14px 0 4px;
        font-weight: 500;
        color: var(--secondary-text-color);
      }
      ol.steps {
        padding-left: 1.4em;
        margin: 0;
      }
      ol.steps li {
        padding: 6px 0 12px;
        line-height: 1.55;
        font-size: 1.05rem;
      }
      .note {
        font-size: 0.85rem;
        color: var(--secondary-text-color);
        border-left: 3px solid var(--primary-color);
        padding-left: 8px;
        margin-top: 4px;
      }
      .section {
        margin-top: 16px;
      }
      .history li {
        margin-bottom: 8px;
      }
      rb-stars.pick {
        --rb-star-size: 36px;
      }
      .version select {
        width: auto;
        min-width: 200px;
      }
      .seg {
        display: inline-flex;
        flex-wrap: wrap;
        gap: 4px;
      }
      .seg button[aria-selected="true"],
      button[aria-pressed="true"] {
        background: var(--primary-color);
        border-color: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      .crumbs a {
        color: inherit;
        text-decoration: none;
      }
      .crumbs a:hover {
        text-decoration: underline;
      }
      .crumbs .sep {
        margin: 0 4px;
        opacity: 0.6;
      }
      .note {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      button.small {
        min-width: 36px;
        min-height: 36px;
        --rb-icon-size: 18px;
        color: var(--secondary-text-color);
      }
      .step-row {
        display: flex;
        gap: 4px;
        align-items: flex-start;
      }
      .inline-note {
        margin-top: 6px;
      }
      ul.ingredients li .txt {
        flex: 1;
      }
      @media (max-width: 600px) {
        .top .lbl {
          display: none;
        }
      }
      .history img {
        height: 72px;
        border-radius: 8px;
        margin-top: 4px;
        cursor: zoom-in;
      }
      .hero-wrap {
        position: relative;
      }
      .hero-wrap .edit-cover {
        position: absolute;
        right: 8px;
        bottom: 20px;
        background: rgba(0, 0, 0, 0.55);
        color: #fff;
        border-color: transparent;
      }
      .hero {
        cursor: zoom-in;
      }
      .thumbs {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .thumbs button {
        padding: 0;
        border-radius: 8px;
        overflow: hidden;
        min-height: 0;
      }
      .thumbs img {
        height: 110px;
        width: auto;
        display: block;
      }
      .cover-pick {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
        gap: 8px;
      }
      .cover-pick button {
        padding: 0;
        border-radius: 8px;
        overflow: hidden;
        aspect-ratio: 1;
      }
      .cover-pick button[aria-pressed="true"] {
        outline: 3px solid var(--primary-color);
        outline-offset: 2px;
      }
      .cover-pick img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      input[type="file"] {
        display: none;
      }
      label.btn {
        margin: 0;
        font-size: 1rem;
        color: var(--primary-text-color);
      }
    `,
  ];

  override render() {
    const { t } = this.ctx;
    if (this._error) {
      return html`<p class="error">${this._error}</p>
        <button @click=${() => this.load()}>${t("common.retry")}</button>`;
    }
    const r = this._recipe;
    if (!r) return html`<p class="muted">${t("common.loading")}</p>`;
    const data = r.version.data;
    return html`
      <div class="top">
        <button class="icon" aria-label=${t("common.back")} @click=${() => this.ctx.go({ view: "list" })}>
          <rb-icon .path=${mdiArrowLeft}></rb-icon>
        </button>
        <h1>${r.title}</h1>
        <button class="primary" @click=${() => this.ctx.go({ view: "cook", recipeId: r.id })}>
          <rb-icon .path=${mdiChefHat}></rb-icon><span class="lbl">${t("cook.start")}</span>
        </button>
        <button aria-label=${t("recipe.edit")} @click=${() => this.ctx.go({ view: "edit", recipeId: r.id })}>
          <rb-icon .path=${mdiPencil}></rb-icon><span class="lbl">${t("recipe.edit")}</span>
        </button>
        <button ?disabled=${this._busy} @click=${this.addToShopping}>
          <rb-icon .path=${mdiCartPlus}></rb-icon><span class="lbl">${t("recipe.shopping")}</span>
        </button>
        ${this.ctx.info?.is_admin
          ? html`<button
              class="danger"
              ?disabled=${this._busy}
              @click=${this.deleteRecipe}
              aria-label=${t("recipe.delete")}
            >
              <rb-icon .path=${mdiDelete}></rb-icon>${this._confirmDelete ? t("common.confirm_delete") : nothing}
            </button>`
          : nothing}
      </div>
      ${r.image_url
        ? html`<div class="hero-wrap">
            <img
              class="hero"
              src=${r.image_url}
              alt=""
              @click=${() => (this._lightbox = { images: [{ url: r.image_url, label: r.title }], index: 0 })}
            />
            <button class="edit-cover" @click=${() => (this._coverDialog = true)}>
              <rb-icon .path=${mdiImageEdit}></rb-icon><span>${t("recipe.change_cover")}</span>
            </button>
          </div>`
        : html`<div class="row">
            <button @click=${() => (this._coverDialog = true)}>
              <rb-icon .path=${mdiImagePlus}></rb-icon>${t("recipe.add_cover")}
            </button>
          </div>`}
      ${r.description ? html`<p>${r.description}</p>` : nothing}
      <div class="row muted">
        ${data.prep_time ? html`<span>${t("recipe.prep")}: ${formatMinutes(t, data.prep_time)}</span>` : nothing}
        ${data.cook_time ? html`<span>${t("recipe.cook")}: ${formatMinutes(t, data.cook_time)}</span>` : nothing}
        ${data.total_time ? html`<span>${t("recipe.total")}: ${formatMinutes(t, data.total_time)}</span>` : nothing}
      </div>
      <div class="row section">
        ${r.categories.map(
          (c) =>
            html`<nav class="chip crumbs" aria-label=${t("recipe.categories")}>
              ${c.path.map(
                (name, i) =>
                  html`${i ? html`<span class="sep">›</span>` : nothing}<a
                      href="#"
                      @click=${(e: Event) => {
                        e.preventDefault();
                        this.openCategory(c.id, c.path.length - 1 - i);
                      }}
                      >${name}</a
                    >`,
              )}
            </nav>`,
        )}
        ${r.tags.map((tag) => html`<span class="chip">#${tag}</span>`)}
        <button @click=${this.openCatDialog}>
          <rb-icon .path=${mdiTagMultipleOutline}></rb-icon>${t("recipe.assign")}
        </button>
        ${r.source_url
          ? html`<a class="btn" href=${r.source_url} target="_blank" rel="noopener noreferrer"
              ><rb-icon .path=${mdiOpenInNew}></rb-icon>${t("recipe.source")}</a
            >`
          : nothing}
      </div>
      ${this.renderVersions(r)} ${this._showDiff && this._diff ? this.renderDiff() : nothing}
      <div class="layout section">
        <div class="card">
          <h2>${t("recipe.ingredients")}</h2>
          ${this.renderServings(r)} ${this.renderIngredients(r)}
        </div>
        <div class="card">
          <h2>${t("recipe.steps")}</h2>
          ${this.renderSteps(r)}
        </div>
      </div>
      ${this.renderOriginal(r)}
      <div class="layout section">
        <div class="card">${this.renderNotes(r)}</div>
        <div class="card">${this.renderRatings(r)}</div>
      </div>
      ${this._lightbox
        ? html`<rb-lightbox
            .t=${t}
            .images=${this._lightbox.images}
            .index=${this._lightbox.index}
            @close=${() => (this._lightbox = null)}
          ></rb-lightbox>`
        : nothing}
      ${this._coverDialog ? this.renderCoverDialog(r) : nothing} ${this._catDialog ? this.renderCatDialog() : nothing}
      ${this._crop?.url
        ? html`<rb-cropper
            .t=${t}
            .src=${this._crop.url}
            @crop=${(e: CustomEvent<Box>) => {
              const path = this._crop!.path;
              this._crop = null;
              void this.setCover(path, e.detail);
            }}
            @cancel=${() => (this._crop = null)}
          ></rb-cropper>`
        : nothing}
    `;
  }

  /** Originalvorlage: die Fotos aus dem Foto-Import, antippen = Vollbild mit Zoom. */
  private renderOriginal(r: Recipe) {
    const { t } = this.ctx;
    const photos = this.sourcePhotos(r);
    if (!photos.length) return nothing;
    const images = photos.map((p, i) => ({ url: p.url, label: t("import.page", { n: i + 1 }) }));
    return html`<div class="card section">
      <h2>${t("recipe.original")}</h2>
      <div class="thumbs">
        ${photos.map(
          (p, i) =>
            html`<button aria-label=${images[i].label} @click=${() => (this._lightbox = { images, index: i })}>
              ${p.url ? html`<img src=${p.url} alt="" loading="lazy" />` : nothing}
            </button>`,
        )}
      </div>
    </div>`;
  }

  private renderCoverDialog(r: Recipe) {
    const { t } = this.ctx;
    const candidates = r.images.filter((i) => i.url);
    const pick = this._coverPick;
    return html`<div class="backdrop" @click=${(e: Event) => e.target === e.currentTarget && (this._coverDialog = false)}>
      <div class="dialog" role="dialog" aria-label=${t("recipe.change_cover")}>
        <h2>${t("recipe.change_cover")}</h2>
        ${candidates.length
          ? html`<p class="muted">${t("recipe.cover_pick")}</p>
              <div class="cover-pick">
                ${candidates.map(
                  (img) =>
                    html`<button aria-pressed=${pick?.id === img.id} @click=${() => (this._coverPick = img)}>
                      <img src=${img.url!} alt="" />
                    </button>`,
                )}
              </div>`
          : nothing}
        <div class="actions">
          <label class="btn" for="recipe-cover"><rb-icon .path=${mdiImagePlus}></rb-icon>${t("draft.upload_cover")}</label>
          <input id="recipe-cover" type="file" accept="image/*" ?disabled=${this._busy} @change=${this.uploadCover} />
          ${r.image_url
            ? html`<button class="danger" ?disabled=${this._busy} @click=${() => this.setCover(null)}>
                <rb-icon .path=${mdiImageRemove}></rb-icon>${t("recipe.remove_cover")}
              </button>`
            : nothing}
          <span class="grow"></span>
          <button @click=${() => (this._coverDialog = false)}>${t("common.cancel")}</button>
          <button
            ?disabled=${!pick || this._busy}
            @click=${() => {
              this._crop = pick;
              this._coverDialog = false;
            }}
          >
            <rb-icon .path=${mdiCrop}></rb-icon>${t("draft.crop")}
          </button>
          <button class="primary" ?disabled=${!pick || this._busy} @click=${() => pick && this.setCover(pick.path)}>
            ${t("recipe.use_as_cover")}
          </button>
        </div>
      </div>
    </div>`;
  }

  private renderVersions(r: Recipe) {
    const { t } = this.ctx;
    const current = r.versions.find((v) => v.id === r.version.id);
    const def = r.versions.find((v) => v.is_default);
    const pick = (id: number) => {
      this._versionId = id;
      void this.load();
    };
    const userId = this.ctx.hass.user?.id;
    const segmented = r.versions.length <= 4;
    return html`<div class="row section version">
      <span class="muted">${t("recipe.version")}</span>
      ${segmented
        ? html`<div class="seg" role="tablist">
            ${r.versions.map(
              (v) =>
                html`<button role="tab" aria-selected=${v.id === r.version.id} @click=${() => pick(v.id)}>
                  ${v.label}${v.is_default ? " ★" : ""}
                </button>`,
            )}
          </div>`
        : html`<select
            aria-label=${t("recipe.version")}
            @change=${(e: Event) => pick(Number((e.target as HTMLSelectElement).value))}
          >
            ${r.versions.map(
              (v) =>
                html`<option value=${String(v.id)} ?selected=${v.id === r.version.id}>
                  ${v.label}${v.is_default ? ` (${t("recipe.default")})` : ""}
                </option>`,
            )}
          </select>`}
      ${current && !current.is_default
        ? html`<button
            ?disabled=${this._busy}
            @click=${() =>
              this.run(async () => {
                await this.ctx.api.setDefaultVersion(r.id, current.id);
                await this.load();
              }, t("recipe.default_set"))}
          >
            ${t("recipe.set_default")}
          </button>`
        : nothing}
      ${def && !def.is_original
        ? html`<button
            ?disabled=${this._busy}
            @click=${() =>
              this.run(async () => {
                await this.ctx.api.resetOriginal(r.id);
                this._versionId = null;
                await this.load();
              }, t("recipe.reset_done"))}
          >
            <rb-icon .path=${mdiRestore}></rb-icon>${t("recipe.reset_original")}
          </button>`
        : nothing}
      ${!r.version.is_original
        ? html`<button
            aria-pressed=${this._showDiff}
            @click=${async () => {
              this._showDiff = !this._showDiff;
              if (this._showDiff) await this.run(() => this.loadDiff());
            }}
          >
            ${this._showDiff ? t("recipe.hide_diff") : t("recipe.show_diff")}
          </button>`
        : nothing}
      ${current && !current.is_original && (current.user_id === userId || this.ctx.info?.is_admin)
        ? html`<button class="danger" ?disabled=${this._busy} @click=${() => this.deleteVersion(current.id)}>
            ${t("recipe.delete_version")}
          </button>`
        : nothing}
    </div>
    ${current?.change_note ? html`<p class="muted">${t("recipe.change_note", { note: current.change_note })}</p>` : nothing}`;
  }

  private async deleteVersion(versionId: number) {
    const r = this._recipe;
    if (!r) return;
    await this.run(async () => {
      await this.ctx.api.deleteVersion(versionId);
      this._versionId = null;
      this._showDiff = false;
      await this.load();
    }, this.ctx.t("recipe.version_deleted"));
  }

  /** Zur Liste, gefiltert nach der angeklickten Ebene des Kategoriepfads. */
  private async openCategory(categoryId: number, levelsUp: number) {
    let id = categoryId;
    if (levelsUp > 0) {
      const tree = this._tree ?? (await this.ctx.api.categories());
      const path = pathTo(tree.categories, categoryId);
      id = path[path.length - 1 - levelsUp]?.id ?? categoryId;
    }
    listFilter.category = String(id);
    listFilter.query = "";
    this.ctx.go({ view: "list" });
  }

  private openCatDialog = async () => {
    const r = this._recipe;
    if (!r) return;
    this._catSel = r.categories.map((c) => c.id);
    this._tagText = r.tags.join(", ");
    this._catDialog = true;
    try {
      this._tree = await this.ctx.api.categories();
    } catch (err) {
      this.ctx.toast(errorText(this.ctx.t, this.ctx.fail(err)));
    }
  };

  private async saveCategories() {
    const r = this._recipe;
    if (!r) return;
    await this.run(async () => {
      await this.ctx.api.updateRecipe(r.id, { category_ids: this._catSel, tags: splitTags(this._tagText) });
      this._catDialog = false;
      await this.load();
    }, this.ctx.t("recipe.categories_saved"));
  }

  private renderCatDialog() {
    const { t } = this.ctx;
    return html`<div class="backdrop" @click=${(e: Event) => e.target === e.currentTarget && (this._catDialog = false)}>
      <div class="dialog" role="dialog" aria-label=${t("recipe.assign")}>
        <h2>${t("recipe.assign")}</h2>
        <label>${t("draft.categories")}</label>
        <rb-category-picker
          .tree=${this._tree}
          .selected=${this._catSel}
          @change=${(e: CustomEvent<number[]>) => (this._catSel = e.detail)}
        ></rb-category-picker>
        <label for="tag-text">${t("draft.tags")}</label>
        <input
          id="tag-text"
          .value=${this._tagText}
          @input=${(e: Event) => (this._tagText = (e.target as HTMLInputElement).value)}
        />
        <div class="actions">
          <button @click=${() => (this._catDialog = false)}>${t("common.cancel")}</button>
          <button class="primary" ?disabled=${this._busy} @click=${this.saveCategories}>${t("common.save")}</button>
        </div>
      </div>
    </div>`;
  }

  private renderDiff() {
    return html`<div class="card section"><rb-diff .ctx=${this.ctx} .diff=${this._diff}></rb-diff></div>`;
  }

  private renderServings(r: Recipe) {
    const { t } = this.ctx;
    const servings = r.version.data.servings;
    if (!servings) return nothing;
    return html`<div class="row">
      <span class="stepper">
        <button class="icon" aria-label="−" @click=${() => this.changeServings(-1)}>
          <rb-icon .path=${mdiMinus}></rb-icon>
        </button>
        <input
          type="number"
          inputmode="decimal"
          min="0.5"
          step="0.5"
          aria-label=${t("recipe.servings")}
          .value=${formatNumber("en", servings, 2)}
          @change=${(e: Event) => this.setServings(Number((e.target as HTMLInputElement).value))}
        />
        <button class="icon" aria-label="+" @click=${() => this.changeServings(1)}>
          <rb-icon .path=${mdiPlus}></rb-icon>
        </button>
      </span>
      <span class="muted">${r.version.data.servings_unit ?? t("recipe.servings")}</span>
    </div>`;
  }

  private canDeleteNote(a: Annotation): boolean {
    return a.user_id === this.ctx.hass.user?.id || !!this.ctx.info?.is_admin;
  }

  private noteLine(a: Annotation) {
    const { t } = this.ctx;
    return html`<div class="note" @click=${(e: Event) => e.stopPropagation()}>
      <span class="grow">${a.text}${a.user_name ? html` <span class="muted">– ${a.user_name}</span>` : nothing}</span>
      ${this.canDeleteNote(a)
        ? html`<button class="icon small" aria-label=${t("recipe.delete_note")} @click=${() => this.deleteNote(a.id)}>
            <rb-icon .path=${mdiClose}></rb-icon>
          </button>`
        : nothing}
    </div>`;
  }

  private async deleteNote(id: number) {
    await this.run(async () => {
      await this.ctx.api.deleteAnnotation(id);
      await this.load();
    });
  }

  /** Notizen an Zutat/Schritt plus Eingabefeld, wenn dafür gerade eine Notiz geschrieben wird. */
  private notesFor(r: Recipe, type: "ingredient" | "step", index: number) {
    const { t } = this.ctx;
    const editing = this._noteTarget?.type === type && this._noteTarget.index === index;
    return html`${r.annotations
      .filter((a) => a.target_type === type && a.target_index === index)
      .map((a) => this.noteLine(a))}
    ${editing
      ? html`<div class="row inline-note" @click=${(e: Event) => e.stopPropagation()}>
          <input
            class="grow"
            .value=${this._noteText}
            placeholder=${t("recipe.note_placeholder")}
            @input=${(e: Event) => (this._noteText = (e.target as HTMLInputElement).value)}
            @keydown=${(e: KeyboardEvent) => e.key === "Enter" && this.saveInlineNote(r)}
          />
          <button class="primary" ?disabled=${!this._noteText.trim() || this._busy} @click=${() => this.saveInlineNote(r)}>
            ${t("common.save")}
          </button>
          <button @click=${() => (this._noteTarget = null)}>${t("common.cancel")}</button>
        </div>`
      : nothing}`;
  }

  private noteButton(type: "ingredient" | "step", index: number) {
    return html`<button
      class="icon small add-note"
      aria-label=${this.ctx.t("recipe.add_inline_note")}
      title=${this.ctx.t("recipe.add_inline_note")}
      @click=${(e: Event) => {
        e.stopPropagation();
        this._noteTarget = { type, index };
        this._noteText = "";
        void this.updateComplete.then(() =>
          this.renderRoot.querySelector<HTMLInputElement>(".inline-note input")?.focus(),
        );
      }}
    >
      <rb-icon .path=${mdiCommentPlusOutline}></rb-icon>
    </button>`;
  }

  private async saveInlineNote(r: Recipe) {
    const target = this._noteTarget;
    const text = this._noteText.trim();
    if (!target || !text) return;
    await this.run(async () => {
      await this.ctx.api.annotate(r.id, text, { ...target, versionId: r.version.id });
      this._noteTarget = null;
      this._noteText = "";
      await this.load();
    });
  }

  private renderIngredients(r: Recipe) {
    let group: string | null = null;
    return html`<ul class="ingredients">
      ${r.version.data.ingredients.map((ing, index) => {
        const header = ing.group && ing.group !== group ? html`<li class="group">${ing.group}</li>` : nothing;
        group = ing.group;
        const done = this._checked.has(index);
        return html`${header}
          <li class=${done ? "done" : ""} @click=${() => this.toggle(index)}>
            <input type="checkbox" .checked=${done} aria-label=${ing.name} tabindex="-1" />
            <span class="txt">
              ${ing.quantity ? html`<span class="qty">${ing.quantity}</span> ` : nothing}${ing.name}
              ${ing.note ? html`<span class="muted">(${ing.note})</span>` : nothing}
              ${this.notesFor(r, "ingredient", index)}
            </span>
            ${this.noteButton("ingredient", index)}
          </li>`;
      })}
    </ul>`;
  }

  private renderSteps(r: Recipe) {
    const { t } = this.ctx;
    let group: string | null = null;
    return html`<ol class="steps">
      ${r.version.data.steps.map((step, index) => {
        const header = step.group && step.group !== group ? html`<h3 class="group">${step.group}</h3>` : nothing;
        group = step.group;
        return html`${header}
          <li>
            <div class="step-row"><span class="grow">${step.text}</span>${this.noteButton("step", index)}</div>
            ${step.timer_seconds
              ? html`<div>
                  <button
                    @click=${() =>
                      timerStore.start(`${r.title} – ${t("timer.step", { n: index + 1 })}`, r.id, step.timer_seconds!)}
                  >
                    <rb-icon .path=${mdiTimerOutline}></rb-icon>
                    ${t("timer.start", { time: formatClock(step.timer_seconds * 1000) })}
                  </button>
                </div>`
              : nothing}
            ${this.notesFor(r, "step", index)}
          </li>`;
      })}
    </ol>`;
  }

  private renderNotes(r: Recipe) {
    const { t } = this.ctx;
    const notes = r.annotations.filter((a) => a.target_type === "recipe");
    return html`<h2>${t("recipe.notes")}</h2>
      ${notes.map(
        (a) =>
          html`<div class="note">
            <span class="grow"
              >${a.text} <span class="muted">– ${a.user_name ?? ""}, ${formatDate(this.ctx.language, a.created)}</span></span
            >
            ${this.canDeleteNote(a)
              ? html`<button class="icon small" aria-label=${t("recipe.delete_note")} @click=${() => this.deleteNote(a.id)}>
                  <rb-icon .path=${mdiClose}></rb-icon>
                </button>`
              : nothing}
          </div>`,
      )}
      <label for="note">${t("recipe.add_note")}</label>
      <div class="row">
        <input
          id="note"
          class="grow"
          .value=${this._note}
          placeholder=${t("recipe.note_placeholder")}
          @input=${(e: Event) => (this._note = (e.target as HTMLInputElement).value)}
        />
        <button
          class="primary"
          ?disabled=${!this._note.trim() || this._busy}
          @click=${() =>
            this.run(async () => {
              await this.ctx.api.annotate(r.id, this._note.trim());
              this._note = "";
              await this.load();
            })}
        >
          ${t("common.save")}
        </button>
      </div>`;
  }

  private renderRatings(r: Recipe) {
    const { t, language } = this.ctx;
    const s = r.stats;
    return html`<h2>${t("recipe.ratings")}</h2>
      ${s.avg_stars !== null
        ? html`<div class="row">
            <rb-stars .value=${s.avg_stars}></rb-stars>
            <span>${t("recipe.avg", { stars: formatNumber(language, s.avg_stars), n: s.rating_count })}</span>
          </div>`
        : html`<p class="muted">${t("recipe.no_ratings")}</p>`}
      <p class="muted">
        ${s.last_cooked
          ? t("recipe.last_cooked", { date: formatDate(language, s.last_cooked) })
          : t("recipe.never_cooked")}
        · ${t("list.cooked", { n: s.cooked_count })}
      </p>
      ${s.per_user.filter((u) => u.avg_stars !== null).map(
        (u) => html`<div class="row muted">
          <span>${u.user_name}</span><rb-stars .value=${u.avg_stars}></rb-stars>
        </div>`,
      )}
      <h3 class="section">${t("recipe.rate")}</h3>
      <rb-stars
        class="pick"
        editable
        .value=${this._stars}
        @change=${(e: CustomEvent<number>) => (this._stars = e.detail)}
      ></rb-stars>
      <label class="row">
        <input
          type="checkbox"
          style="width:22px"
          .checked=${this._cooked}
          @change=${(e: Event) => (this._cooked = (e.target as HTMLInputElement).checked)}
        />
        ${t("recipe.cooked")}
      </label>
      <label for="comment">${t("recipe.comment")}</label>
      <input
        id="comment"
        .value=${this._comment}
        @input=${(e: Event) => (this._comment = (e.target as HTMLInputElement).value)}
      />
      <div class="row section">
        <label class="btn photo-btn" for="rating-photo">
          <rb-icon .path=${mdiImagePlus}></rb-icon>${this._ratingPhoto ? this._ratingPhoto.name : t("cook.photo")}
        </label>
        <input
          id="rating-photo"
          type="file"
          accept="image/*"
          hidden
          @change=${(e: Event) => (this._ratingPhoto = (e.target as HTMLInputElement).files?.[0] ?? null)}
        />
        <button class="primary" ?disabled=${this._busy} @click=${() => this.submitRating(r)}>
          ${t("common.save")}
        </button>
      </div>
      ${r.history.length
        ? html`<h3 class="section">${t("recipe.history")}</h3>
            <ul class="history">
              ${r.history.map(
                (h) =>
                  html`<li>
                    <span class="muted">${formatDate(language, h.cooked_at ?? h.created)} · ${h.user_name ?? ""}</span>
                    ${h.stars !== null ? html`<rb-stars .value=${h.stars}></rb-stars>` : nothing}
                    ${h.comment ? html`<div>${h.comment}</div>` : nothing}
                    ${h.photo_url
                      ? html`<img
                          src=${h.photo_url}
                          alt=${t("recipe.cook_photo")}
                          loading="lazy"
                          @click=${() => (this._lightbox = { images: [{ url: h.photo_url!, label: h.comment ?? "" }], index: 0 })}
                        />`
                      : nothing}
                  </li>`,
              )}
            </ul>`
        : nothing}`;
  }

  private async submitRating(r: Recipe) {
    if (this._stars === null && !this._cooked && !this._comment.trim()) {
      this.ctx.toast(this.ctx.t("recipe.choose_stars"));
      return;
    }
    await this.run(async () => {
      const { cook_log_id } = await this.ctx.api.rate(r.id, this._stars, this._comment.trim(), this._cooked, r.version.id);
      if (this._ratingPhoto) {
        await this.ctx.api.uploadImage("cook_photo", cook_log_id, await downscale(this._ratingPhoto));
        this._ratingPhoto = null;
      }
      this._stars = null;
      this._comment = "";
      await this.load();
    }, this.ctx.t("recipe.rated"));
  }

  private addToShopping = () => {
    const r = this._recipe;
    if (!r) return;
    void this.run(async () => {
      const result = await this.ctx.api.addToShoppingList(r.id, this._servings);
      this.ctx.toast(this.ctx.t("recipe.shopping_done", { n: result.items.length }));
    });
  };

  private deleteRecipe = () => {
    const r = this._recipe;
    if (!r) return;
    if (!this._confirmDelete) {
      this._confirmDelete = true;
      setTimeout(() => (this._confirmDelete = false), 4000);
      return;
    }
    void this.run(async () => {
      await this.ctx.api.deleteRecipe(r.id);
      this.ctx.go({ view: "list" });
    }, this.ctx.t("recipe.deleted"));
  };
}

if (!customElements.get("rb-recipe-view")) customElements.define("rb-recipe-view", RbRecipeView);
