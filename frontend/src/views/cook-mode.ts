import {
  mdiCheck,
  mdiChevronLeft,
  mdiChevronRight,
  mdiClose,
  mdiFormatListChecks,
  mdiFullscreen,
  mdiImagePlus,
  mdiTimerOutline,
} from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";
import "../components/rb-icon";
import "../components/rb-stars";
import "../components/rb-timer-bar";
import type { PanelContext } from "../context";
import { ScreenWake, type WakeState, stepIndex, swipeDirection } from "../cook";
import { formatClock } from "../format";
import { errorText } from "../i18n";
import { downscale } from "../image";
import { dialogStyles, shared } from "../styles";
import { timerStore } from "../timers";
import type { Recipe } from "../types";

/** Kochmodus: ein Schritt pro Bildschirm, große Schrift, Zutaten abhaken, Timer, Bildschirm bleibt an. */
export class RbCookMode extends LitElement {
  static override properties = {
    ctx: { attribute: false },
    recipeId: { type: Number },
    _recipe: { state: true },
    _step: { state: true },
    _checked: { state: true },
    _showIngredients: { state: true },
    _wake: { state: true },
    _error: { state: true },
    _stars: { state: true },
    _comment: { state: true },
    _saveVersion: { state: true },
    _photo: { state: true },
    _busy: { state: true },
  };
  declare ctx: PanelContext;
  declare recipeId: number;
  declare _recipe: Recipe | null;
  declare _step: number;
  declare _checked: Set<number>;
  declare _showIngredients: boolean;
  declare _wake: WakeState;
  declare _error: string;
  declare _stars: number | null;
  declare _comment: string;
  declare _saveVersion: boolean;
  declare _photo: File | null;
  declare _busy: boolean;
  private _screen = new ScreenWake(
    (navigator as Navigator & { wakeLock?: ConstructorParameters<typeof ScreenWake>[0] }).wakeLock,
    (s) => (this._wake = s),
  );
  private _start: { x: number; y: number } | null = null;
  private _onKey = (e: KeyboardEvent) => {
    if ((e.target as HTMLElement)?.closest?.("input, textarea")) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") this.go(1);
    else if (e.key === "ArrowLeft" || e.key === "PageUp") this.go(-1);
    else if (e.key === "Escape") this.exit();
  };
  private _onVisibility = () => void this._screen.resume(document.visibilityState === "visible");

  constructor() {
    super();
    this._recipe = null;
    this._step = 0;
    this._checked = new Set();
    this._showIngredients = window.matchMedia?.("(min-width: 900px)").matches ?? true;
    this._wake = "off";
    this._error = "";
    this._stars = null;
    this._comment = "";
    this._saveVersion = false;
    this._photo = null;
    this._busy = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("keydown", this._onKey);
    document.addEventListener("visibilitychange", this._onVisibility);
    void this._screen.enable();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("keydown", this._onKey);
    document.removeEventListener("visibilitychange", this._onVisibility);
    void this._screen.disable();
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
  }

  override updated(changed: Map<string, unknown>): void {
    if (changed.has("recipeId")) void this.load();
  }

  private async load() {
    try {
      this._recipe = await this.ctx.api.recipe(this.recipeId);
      this._step = 0;
    } catch (err) {
      this._error = errorText(this.ctx.t, this.ctx.fail(err));
    }
  }

  private go(delta: number) {
    const r = this._recipe;
    if (!r) return;
    this._step = stepIndex(this._step, delta, r.version.data.steps.length);
  }

  private exit() {
    this.ctx.go({ view: "recipe", recipeId: this.recipeId });
  }

  private toggle(index: number) {
    const next = new Set(this._checked);
    if (next.has(index)) next.delete(index);
    else next.add(index);
    this._checked = next;
  }

  private fullscreen() {
    const el = document.documentElement;
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
    else void el.requestFullscreen?.().catch(() => this.ctx.toast(this.ctx.t("cook.no_fullscreen")));
  }

  private down(e: PointerEvent) {
    if ((e.target as HTMLElement).closest("button, input, textarea, a")) return;
    this._start = { x: e.clientX, y: e.clientY };
  }

  private up(e: PointerEvent) {
    const s = this._start;
    this._start = null;
    if (!s) return;
    const dir = swipeDirection(e.clientX - s.x, e.clientY - s.y);
    if (dir) this.go(dir === -1 ? 1 : -1);
  }

  private async finish() {
    const r = this._recipe;
    if (!r) return;
    this._busy = true;
    try {
      const { cook_log_id } = await this.ctx.api.rate(r.id, this._stars, this._comment.trim(), true, r.version.id);
      if (this._photo) await this.ctx.api.uploadImage("cook_photo", cook_log_id, await downscale(this._photo));
      this.ctx.toast(this.ctx.t("recipe.rated"));
      if (this._saveVersion) this.ctx.go({ view: "edit", recipeId: r.id, cookLogId: cook_log_id });
      else this.exit();
    } catch (err) {
      this.ctx.toast(errorText(this.ctx.t, this.ctx.fail(err)));
    } finally {
      this._busy = false;
    }
  }

  static override styles = [
    shared,
    dialogStyles,
    css`
      :host {
        position: fixed;
        inset: 0;
        z-index: 6;
        display: flex;
        flex-direction: column;
        background: var(--primary-background-color);
        padding-top: env(safe-area-inset-top, 0);
      }
      .bar {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 6px 10px;
        border-bottom: 1px solid var(--divider-color);
      }
      .bar .title {
        flex: 1;
        font-size: 1.1rem;
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .bar button[aria-pressed="true"] {
        background: color-mix(in srgb, var(--primary-color) 18%, transparent);
        border-color: var(--primary-color);
      }
      .progress {
        height: 4px;
        background: var(--divider-color);
      }
      .progress div {
        height: 100%;
        background: var(--primary-color);
        transition: width 0.2s;
      }
      .body {
        flex: 1;
        min-height: 0;
        display: flex;
      }
      aside {
        width: min(360px, 40%);
        overflow: auto;
        border-right: 1px solid var(--divider-color);
        padding: 12px 16px;
      }
      @media (max-width: 700px) {
        aside {
          position: absolute;
          inset: 0;
          top: auto;
          width: 100%;
          max-height: 60%;
          z-index: 2;
          background: var(--card-background-color);
          border: none;
          box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.25);
          border-radius: 16px 16px 0 0;
        }
      }
      aside ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      aside li {
        display: flex;
        gap: 12px;
        align-items: center;
        min-height: 52px;
        border-bottom: 1px solid var(--divider-color);
        font-size: 1.15rem;
        cursor: pointer;
      }
      aside li.done span {
        text-decoration: line-through;
        opacity: 0.5;
      }
      aside li input {
        width: 26px;
        min-height: 26px;
        flex: none;
      }
      aside .group {
        font-weight: 500;
        color: var(--secondary-text-color);
        margin: 14px 0 4px;
      }
      main {
        flex: 1;
        min-width: 0;
        overflow: auto;
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: 24px clamp(16px, 5vw, 64px);
        touch-action: pan-y;
        user-select: none;
      }
      .counter {
        color: var(--secondary-text-color);
        font-size: 1.1rem;
        margin-bottom: 12px;
      }
      .text {
        font-size: clamp(1.4rem, 3.2vw, 2.4rem);
        line-height: 1.45;
      }
      .timer {
        margin-top: 24px;
      }
      .timer button {
        font-size: 1.2rem;
        min-height: 56px;
        padding: 0 22px;
      }
      .nav {
        display: flex;
        gap: 12px;
        padding: 10px 12px;
        padding-bottom: calc(10px + env(safe-area-inset-bottom, 0));
        border-top: 1px solid var(--divider-color);
      }
      .nav button {
        flex: 1;
        min-height: 60px;
        font-size: 1.15rem;
        border-radius: 30px;
      }
      .hint {
        margin: 8px 12px 0;
        font-size: 0.9rem;
      }
      rb-stars.big {
        --rb-star-size: 44px;
      }
      input[type="file"] {
        display: none;
      }
      label.btn {
        margin: 0;
        font-size: 1rem;
        color: var(--primary-text-color);
      }
      .check {
        display: flex;
        align-items: center;
        gap: 10px;
        color: var(--primary-text-color);
        font-size: 1rem;
      }
      .check input {
        width: 22px;
        min-height: 22px;
      }
    `,
  ];

  override render() {
    const { t } = this.ctx;
    if (this._error) return html`<p class="error">${this._error}</p>`;
    const r = this._recipe;
    if (!r) return html`<p class="muted" style="padding:16px">${t("common.loading")}</p>`;
    const steps = r.version.data.steps;
    const done = this._step >= steps.length;
    const progress = steps.length ? Math.min(1, this._step / steps.length) : 1;
    return html`
      <div class="bar">
        <button class="icon" aria-label=${t("cook.exit")} @click=${this.exit}>
          <rb-icon .path=${mdiClose}></rb-icon>
        </button>
        <span class="title">${r.title}</span>
        <button
          aria-pressed=${this._showIngredients}
          @click=${() => (this._showIngredients = !this._showIngredients)}
        >
          <rb-icon .path=${mdiFormatListChecks}></rb-icon><span>${t("recipe.ingredients")}</span>
        </button>
        <button class="icon" aria-label=${t("cook.fullscreen")} @click=${this.fullscreen}>
          <rb-icon .path=${mdiFullscreen}></rb-icon>
        </button>
      </div>
      <div class="progress"><div style=${`width:${progress * 100}%`}></div></div>
      ${this._wake === "unsupported" || this._wake === "denied"
        ? html`<p class="warning hint">${t("cook.no_wake_lock")}</p>`
        : nothing}
      <div class="body">
        ${this._showIngredients ? this.renderIngredients(r) : nothing}
        <main @pointerdown=${this.down} @pointerup=${this.up} @pointercancel=${() => (this._start = null)}>
          ${done ? this.renderDone(r) : this.renderStep(r, this._step)}
        </main>
      </div>
      <div class="nav">
        <button ?disabled=${this._step === 0} @click=${() => this.go(-1)}>
          <rb-icon .path=${mdiChevronLeft}></rb-icon>${t("cook.back")}
        </button>
        ${done
          ? html`<button class="primary" ?disabled=${this._busy} @click=${this.finish}>
              <rb-icon .path=${mdiCheck}></rb-icon>${t("cook.save_rating")}
            </button>`
          : html`<button class="primary" @click=${() => this.go(1)}>
              ${this._step === steps.length - 1 ? t("cook.finish") : t("cook.next")}
              <rb-icon .path=${mdiChevronRight}></rb-icon>
            </button>`}
      </div>
      <rb-timer-bar .t=${t}></rb-timer-bar>
    `;
  }

  private renderIngredients(r: Recipe) {
    let group: string | null = null;
    return html`<aside aria-label=${this.ctx.t("recipe.ingredients")}>
      <ul>
        ${r.version.data.ingredients.map((ing, i) => {
          const header = ing.group && ing.group !== group ? html`<li class="group">${ing.group}</li>` : nothing;
          group = ing.group;
          const done = this._checked.has(i);
          return html`${header}
            <li class=${done ? "done" : ""} @click=${() => this.toggle(i)}>
              <input type="checkbox" .checked=${done} tabindex="-1" aria-label=${ing.name} />
              <span>${ing.quantity ? html`<strong>${ing.quantity}</strong> ` : nothing}${ing.name}</span>
            </li>`;
        })}
      </ul>
    </aside>`;
  }

  private renderStep(r: Recipe, index: number) {
    const { t } = this.ctx;
    const step = r.version.data.steps[index];
    const notes = r.annotations.filter((a) => a.target_type === "step" && a.target_index === index);
    return html`
      <div class="counter">
        ${step.group ? html`${step.group} · ` : nothing}${t("cook.step_of", {
          n: index + 1,
          total: r.version.data.steps.length,
        })}
      </div>
      <div class="text">${step.text}</div>
      ${notes.map((a) => html`<p class="muted">📝 ${a.text}</p>`)}
      ${step.timer_seconds
        ? html`<div class="timer">
            <button
              class="primary"
              @click=${() =>
                timerStore.start(`${r.title} – ${t("timer.step", { n: index + 1 })}`, r.id, step.timer_seconds!)}
            >
              <rb-icon .path=${mdiTimerOutline}></rb-icon>
              ${t("timer.start", { time: formatClock(step.timer_seconds * 1000) })}
            </button>
          </div>`
        : nothing}
    `;
  }

  /** Abschluss: „Wie war's?“ – Sterne, Text, Foto, optional Änderungen als neue Version. */
  private renderDone(r: Recipe) {
    const { t } = this.ctx;
    return html`<div style="max-width:640px">
      <h1>${t("cook.how_was_it")}</h1>
      <rb-stars
        class="big"
        editable
        .value=${this._stars}
        @change=${(e: CustomEvent<number>) => (this._stars = e.detail)}
      ></rb-stars>
      <label for="cook-comment">${t("recipe.comment")}</label>
      <textarea
        id="cook-comment"
        style="min-height:90px"
        .value=${this._comment}
        @input=${(e: Event) => (this._comment = (e.target as HTMLTextAreaElement).value)}
      ></textarea>
      <div class="row" style="margin-top:12px">
        <label class="btn" for="cook-photo">
          <rb-icon .path=${mdiImagePlus}></rb-icon>${this._photo ? this._photo.name : t("cook.photo")}
        </label>
        <input
          id="cook-photo"
          type="file"
          accept="image/*"
          @change=${(e: Event) => (this._photo = (e.target as HTMLInputElement).files?.[0] ?? null)}
        />
      </div>
      <label class="check">
        <input
          type="checkbox"
          .checked=${this._saveVersion}
          @change=${(e: Event) => (this._saveVersion = (e.target as HTMLInputElement).checked)}
        />
        ${t("cook.save_version", { version: r.version.label })}
      </label>
    </div>`;
  }
}

if (!customElements.get("rb-cook-mode")) customElements.define("rb-cook-mode", RbCookMode);
