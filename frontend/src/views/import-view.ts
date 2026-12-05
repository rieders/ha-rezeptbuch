import {
  mdiArrowDown,
  mdiArrowUp,
  mdiCamera,
  mdiClose,
  mdiImageMultiple,
  mdiLink,
  mdiPencilPlus,
  mdiRobotOutline,
} from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";
import "../components/rb-icon";
import type { PanelContext } from "../context";
import { downscale } from "../image";
import { errorText } from "../i18n";
import { clearPending, loadPending, savePending } from "../pending";
import { shared } from "../styles";
import type { Draft } from "../types";

const MAX_PAGES = 10;

/** In HAs Einstellungen springen (gleiche Navigation wie im HA-Frontend). */
export function openHaPage(path: string, e?: Event): void {
  e?.preventDefault();
  history.pushState(null, "", path);
  window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
}

export class RbImportView extends LitElement {
  static override properties = {
    ctx: { attribute: false },
    _tab: { state: true },
    _url: { state: true },
    _draft: { state: true },
    _uploading: { state: true },
    _busy: { state: true },
    _error: { state: true },
    _duplicate: { state: true },
  };
  declare ctx: PanelContext;
  declare _tab: "url" | "photo" | "manual";
  declare _url: string;
  declare _draft: Draft | null;
  declare _uploading: number;
  declare _busy: boolean;
  declare _error: string;
  declare _duplicate: { recipe_id: number; title: string } | null;

  constructor() {
    super();
    this._tab = "url";
    this._url = "";
    this._draft = null;
    this._uploading = 0;
    this._busy = false;
    this._error = "";
    this._duplicate = null;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    void this.resume();
  }

  /** Nach einem Neustart der App: angefangenen Foto-Entwurf wieder aufnehmen. */
  private async resume() {
    const pending = loadPending();
    if (!pending || pending.path !== "/import") return;
    try {
      const draft = await this.ctx.api.draft(pending.draftId);
      if (draft.source_type === "photo" && draft.status === "pending") {
        this._draft = draft;
        this._tab = "photo";
      } else clearPending(pending.draftId);
    } catch (err) {
      if (this.ctx.fail(err).code === "draft_not_found") clearPending(pending.draftId);
    }
  }

  private async importUrl(allowDuplicate = false) {
    this._busy = true;
    this._error = "";
    this._duplicate = null;
    try {
      const result = await this.ctx.api.importUrl(this._url.trim(), allowDuplicate);
      if (result.status === "duplicate") this._duplicate = { recipe_id: result.recipe_id, title: result.title };
      else this.ctx.go({ view: "draft", draftId: result.draft.id });
    } catch (err) {
      this._error = errorText(this.ctx.t, this.ctx.fail(err));
    } finally {
      this._busy = false;
    }
  }

  /** Fotos sofort (verkleinert) hochladen – der Entwurf existiert danach auf dem Server. */
  private async addFiles(e: Event) {
    const input = e.target as HTMLInputElement;
    const free = MAX_PAGES - (this._draft?.pages.length ?? 0);
    const files = Array.from(input.files ?? [])
      .filter((f) => f.type.startsWith("image/") || !f.type)
      .slice(0, Math.max(0, free));
    input.value = "";
    if (!files.length) {
      if (free <= 0) this.ctx.toast(this.ctx.t("error.no_photos"));
      return;
    }
    this._error = "";
    this._uploading = files.length;
    try {
      const blobs = await Promise.all(files.map((f) => downscale(f)));
      const draft = await this.ctx.api.uploadDraftPhotos(blobs, this._draft?.id);
      this._draft = draft;
      savePending(draft.id, "/import");
    } catch (err) {
      this._error = errorText(this.ctx.t, this.ctx.fail(err));
    } finally {
      this._uploading = 0;
    }
  }

  private async setPages(paths: string[]) {
    const d = this._draft;
    if (!d) return;
    try {
      this._draft = await this.ctx.api.setPages(d.id, paths);
    } catch (err) {
      this._error = errorText(this.ctx.t, this.ctx.fail(err));
    }
  }

  private move(index: number, delta: number) {
    const paths = this._draft?.pages.map((p) => p.path) ?? [];
    const target = index + delta;
    if (target < 0 || target >= paths.length) return;
    [paths[index], paths[target]] = [paths[target], paths[index]];
    void this.setPages(paths);
  }

  private removePage(index: number) {
    const d = this._draft;
    if (!d) return;
    if (d.pages.length === 1) {
      void this.discard();
      return;
    }
    void this.setPages(d.pages.filter((_, i) => i !== index).map((p) => p.path));
  }

  private async discard() {
    const d = this._draft;
    if (!d) return;
    try {
      await this.ctx.api.discardDraft(d.id);
    } catch {
      /* schon weg */
    }
    clearPending(d.id);
    this._draft = null;
  }

  private async analyze() {
    const d = this._draft;
    if (!d) return;
    this._busy = true;
    this._error = "";
    try {
      await this.ctx.api.recognize(d.id);
      savePending(d.id, `/entwurf/${d.id}`);
      this.ctx.go({ view: "draft", draftId: d.id });
    } catch (err) {
      this._error = `${errorText(this.ctx.t, this.ctx.fail(err))} ${this.ctx.t("import.photos_kept")}`;
    } finally {
      this._busy = false;
    }
  }

  private manualFromPhotos() {
    const d = this._draft;
    if (!d) return;
    savePending(d.id, `/entwurf/${d.id}`);
    this.ctx.go({ view: "draft", draftId: d.id });
  }

  private async createManual() {
    this._busy = true;
    try {
      const draft = await this.ctx.api.createDraft();
      this.ctx.go({ view: "draft", draftId: draft.id });
    } catch (err) {
      this._error = errorText(this.ctx.t, this.ctx.fail(err));
    } finally {
      this._busy = false;
    }
  }

  static override styles = [
    shared,
    css`
      .tabs {
        display: flex;
        gap: 8px;
        margin-bottom: 16px;
        flex-wrap: wrap;
      }
      .tabs button[aria-selected="true"] {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        border-color: var(--primary-color);
      }
      .pages {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 10px;
        margin: 12px 0;
      }
      .page img {
        width: 100%;
        aspect-ratio: 3 / 4;
        object-fit: cover;
        border-radius: 8px;
        display: block;
      }
      .page .tools span {
        white-space: nowrap;
        font-size: 0.85rem;
      }
      .page .tools {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      input[type="file"] {
        display: none;
      }
      .card {
        max-width: 900px;
      }
      label.btn {
        margin: 0;
        font-size: 1rem;
        color: var(--primary-text-color);
      }
      label.btn.primary {
        background: var(--primary-color);
        border-color: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      .hint {
        font-size: 0.85rem;
        margin-top: 8px;
      }
      .warning ul {
        margin: 4px 0;
        padding-left: 1.2em;
      }
    `,
  ];

  override render() {
    const { t } = this.ctx;
    const tab = (id: "url" | "photo" | "manual", icon: string, label: string) =>
      html`<button role="tab" aria-selected=${this._tab === id} @click=${() => (this._tab = id)}>
        <rb-icon .path=${icon}></rb-icon>${label}
      </button>`;
    return html`
      <h1>${t("import.title")}</h1>
      <div class="tabs" role="tablist">
        ${tab("url", mdiLink, t("import.tab_url"))} ${tab("photo", mdiCamera, t("import.tab_photo"))}
        ${tab("manual", mdiPencilPlus, t("import.tab_manual"))}
      </div>
      <div class="card">
        ${this._tab === "url" ? this.renderUrl() : this._tab === "photo" ? this.renderPhoto() : this.renderManual()}
      </div>
      ${this._error ? html`<p class="error">${this._error}</p>` : nothing}
    `;
  }

  private renderUrl() {
    const { t } = this.ctx;
    return html`<label for="url">${t("import.url_label")}</label>
      <div class="row">
        <input
          id="url"
          class="grow"
          type="url"
          inputmode="url"
          autocomplete="off"
          placeholder="https://…"
          .value=${this._url}
          @input=${(e: Event) => (this._url = (e.target as HTMLInputElement).value)}
          @keydown=${(e: KeyboardEvent) => e.key === "Enter" && this._url.trim() && this.importUrl()}
        />
        <button class="primary" ?disabled=${this._busy || !this._url.trim()} @click=${() => this.importUrl()}>
          ${this._busy ? t("import.working") : t("import.url_button")}
        </button>
      </div>
      ${this._duplicate
        ? html`<p class="warning row">
            <span class="grow">${t("import.duplicate", { title: this._duplicate.title })}</span>
            <button @click=${() => this.ctx.go({ view: "recipe", recipeId: this._duplicate!.recipe_id })}>
              ${t("import.open_existing")}
            </button>
            <button @click=${() => this.importUrl(true)}>${t("draft.save_anyway")}</button>
          </p>`
        : nothing}`;
  }

  private renderManual() {
    const { t } = this.ctx;
    return html`<p class="muted">${t("import.manual_hint")}</p>
      <button class="primary" ?disabled=${this._busy} @click=${this.createManual}>
        <rb-icon .path=${mdiPencilPlus}></rb-icon>${t("import.manual_button")}
      </button>`;
  }

  /** Hinweis, wenn keine KI-Aufgabe nutzbar ist – mit Weg zur Abhilfe. */
  private renderAiHint() {
    const { t, info } = this.ctx;
    if (!info || info.ai_task_available) return nothing;
    const missing = info.ai_task_problem === "ai_task_entity_not_found";
    return html`<div class="warning">
      <strong>${missing ? t("import.ai_missing_entity") : t("import.no_ai")}</strong>
      <p>${t("import.ai_providers")}</p>
      <div class="row">
        <a
          class="btn"
          href="/config/integrations/integration/rezeptbuch"
          @click=${(e: Event) => openHaPage("/config/integrations/integration/rezeptbuch", e)}
          >${t("import.ai_options")}</a
        >
        <a
          class="btn"
          href="/config/integrations/dashboard"
          @click=${(e: Event) => openHaPage("/config/integrations/dashboard", e)}
          >${t("import.ai_add")}</a
        >
      </div>
      <p class="muted hint">${t("import.ai_manual")}</p>
    </div>`;
  }

  private renderPhoto() {
    const { t, info } = this.ctx;
    const d = this._draft;
    const pages = d?.pages ?? [];
    const full = pages.length >= MAX_PAGES;
    const busy = this._busy || this._uploading > 0;
    return html`${this.renderAiHint()}
      <p class="muted">${t("import.photo_hint")}</p>
      <div class="row">
        <label class="btn primary" for="files" ?hidden=${full}>
          <rb-icon .path=${mdiImageMultiple}></rb-icon>${pages.length ? t("import.add_gallery") : t("import.gallery")}
        </label>
        <input id="files" type="file" accept="image/*" multiple ?disabled=${busy || full} @change=${this.addFiles} />
        <label class="btn" for="camera" ?hidden=${full}>
          <rb-icon .path=${mdiCamera}></rb-icon>${t("import.camera")}
        </label>
        <input
          id="camera"
          type="file"
          accept="image/*"
          capture="environment"
          ?disabled=${busy || full}
          @change=${this.addFiles}
        />
      </div>
      <p class="muted hint">${t("import.camera_hint")}</p>
      ${this._uploading ? html`<p class="muted">${t("import.uploading", { n: this._uploading })}</p>` : nothing}
      ${pages.length
        ? html`<div class="pages">
              ${pages.map(
                (p, i) => html`<div class="page">
                  ${p.url ? html`<img src=${p.url} alt=${t("import.page", { n: i + 1 })} />` : nothing}
                  <div class="tools">
                    <button
                      class="icon"
                      aria-label=${t("import.move_up")}
                      ?disabled=${i === 0 || busy}
                      @click=${() => this.move(i, -1)}
                    >
                      <rb-icon .path=${mdiArrowUp}></rb-icon>
                    </button>
                    <span class="muted">${t("import.page", { n: i + 1 })}</span>
                    <button
                      class="icon"
                      aria-label=${t("import.move_down")}
                      ?disabled=${i === pages.length - 1 || busy}
                      @click=${() => this.move(i, 1)}
                    >
                      <rb-icon .path=${mdiArrowDown}></rb-icon>
                    </button>
                    <button
                      class="icon"
                      aria-label=${t("import.remove")}
                      ?disabled=${busy}
                      @click=${() => this.removePage(i)}
                    >
                      <rb-icon .path=${mdiClose}></rb-icon>
                    </button>
                  </div>
                </div>`,
              )}
            </div>
            <p class="muted hint">${t("import.saved_as_draft")}</p>
            <div class="row">
              <button
                class="primary"
                ?disabled=${busy || (info !== null && !info.ai_task_available)}
                @click=${this.analyze}
              >
                <rb-icon .path=${mdiRobotOutline}></rb-icon>${this._busy ? t("import.analyzing") : t("import.analyze")}
              </button>
              <button ?disabled=${busy} @click=${this.manualFromPhotos}>${t("import.manual_from_photos")}</button>
              <button class="danger" ?disabled=${busy} @click=${this.discard}>${t("draft.discard")}</button>
            </div>`
        : nothing}`;
  }
}

if (!customElements.get("rb-import-view")) customElements.define("rb-import-view", RbImportView);
