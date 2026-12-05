import { mdiArrowDown, mdiArrowLeft, mdiArrowUp, mdiClose, mdiContentSave, mdiPlus, mdiTimerOutline } from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";
import type { VersionInput } from "../api";
import "../components/rb-category-picker";
import "../components/rb-icon";
import type { PanelContext } from "../context";
import { errorText } from "../i18n";
import { shared } from "../styles";
import type { CategoryTree, Recipe } from "../types";
import { type EditorForm, formFromRecipe, metaChanges, minutesToSeconds, versionChanged, versionInput } from "./editor-form";

/** Bestehendes Rezept bearbeiten. Zutaten/Schritte/Portionen/Zeiten → immer neue Version. */
export class RbRecipeEditor extends LitElement {
  static override properties = {
    ctx: { attribute: false },
    recipeId: { type: Number },
    cookLogId: { type: Number },
    _recipe: { state: true },
    _form: { state: true },
    _tree: { state: true },
    _error: { state: true },
    _busy: { state: true },
  };
  declare ctx: PanelContext;
  declare recipeId: number;
  declare cookLogId: number | null;
  declare _recipe: Recipe | null;
  declare _form: EditorForm | null;
  declare _tree: CategoryTree | null;
  declare _error: string;
  declare _busy: boolean;
  private _initial: EditorForm | null = null;

  constructor() {
    super();
    this.cookLogId = null;
    this._recipe = null;
    this._form = null;
    this._tree = null;
    this._error = "";
    this._busy = false;
  }

  override updated(changed: Map<string, unknown>): void {
    if (changed.has("recipeId")) void this.load();
  }

  private async load() {
    this._error = "";
    try {
      const [recipe, tree] = await Promise.all([this.ctx.api.recipe(this.recipeId), this.ctx.api.categories()]);
      this._recipe = recipe;
      this._tree = tree;
      this._form = formFromRecipe(recipe);
      this._initial = formFromRecipe(recipe);
    } catch (err) {
      this._error = errorText(this.ctx.t, this.ctx.fail(err));
    }
  }

  private set<K extends keyof EditorForm>(key: K, value: EditorForm[K]) {
    if (this._form) this._form = { ...this._form, [key]: value };
  }

  private setStep(index: number, changes: Partial<EditorForm["steps"][number]>) {
    const f = this._form;
    if (!f) return;
    this.set(
      "steps",
      f.steps.map((s, i) => (i === index ? { ...s, ...changes } : s)),
    );
  }

  private moveStep(index: number, delta: number) {
    const steps = [...(this._form?.steps ?? [])];
    const target = index + delta;
    if (target < 0 || target >= steps.length) return;
    [steps[index], steps[target]] = [steps[target], steps[index]];
    this.set("steps", steps);
  }

  private async save() {
    const f = this._form;
    const r = this._recipe;
    if (!f || !r || !this._initial) return;
    if (!f.title.trim()) {
      this.ctx.toast(this.ctx.t("editor.title_required"));
      return;
    }
    this._busy = true;
    try {
      const meta = metaChanges(this._initial, f);
      if (Object.keys(meta).length) await this.ctx.api.updateRecipe(r.id, meta);
      if (versionChanged(this._initial, f) || this.cookLogId) {
        const input: VersionInput = versionInput(f, this.cookLogId);
        await this.ctx.api.saveVersion(r.id, input);
        this.ctx.toast(this.ctx.t("editor.saved_version"));
      } else this.ctx.toast(this.ctx.t("editor.saved"));
      this.ctx.go({ view: "recipe", recipeId: r.id });
    } catch (err) {
      this.ctx.toast(errorText(this.ctx.t, this.ctx.fail(err)));
    } finally {
      this._busy = false;
    }
  }

  static override styles = [
    shared,
    css`
      .top {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 12px;
      }
      .top h1 {
        flex: 1;
        margin: 0;
      }
      .layout {
        display: grid;
        grid-template-columns: 1fr 1.3fr;
        gap: 16px;
        align-items: start;
      }
      @media (max-width: 860px) {
        .layout {
          grid-template-columns: 1fr;
        }
      }
      .nums {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
        gap: 0 8px;
      }
      textarea.ing {
        min-height: 300px;
      }
      .step {
        border: 1px solid var(--divider-color);
        border-radius: 10px;
        padding: 8px;
        margin-bottom: 8px;
      }
      .step textarea {
        min-height: 80px;
      }
      .step .tools {
        display: flex;
        align-items: center;
        gap: 4px;
        margin-top: 6px;
        flex-wrap: wrap;
      }
      .step .timer {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        color: var(--secondary-text-color);
      }
      .step .timer input {
        width: 90px;
      }
      .num {
        font-weight: 500;
        margin-right: auto;
      }
      .actions {
        position: sticky;
        bottom: 0;
        padding: 12px 0;
        background: var(--primary-background-color);
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        justify-content: flex-end;
        z-index: 2;
      }
      .info {
        margin-bottom: 12px;
      }
    `,
  ];

  override render() {
    const { t } = this.ctx;
    if (this._error) return html`<p class="error">${this._error}</p>`;
    const r = this._recipe;
    const f = this._form;
    if (!r || !f) return html`<p class="muted">${t("common.loading")}</p>`;
    const value = (e: Event) => (e.target as HTMLInputElement | HTMLTextAreaElement).value;
    const back = () => this.ctx.go({ view: "recipe", recipeId: r.id });
    return html`
      <div class="top">
        <button class="icon" aria-label=${t("common.back")} @click=${back}>
          <rb-icon .path=${mdiArrowLeft}></rb-icon>
        </button>
        <h1>${t("editor.title")}</h1>
      </div>
      <p class="muted info">
        ${t("editor.version_hint", { version: r.version.label })}
        ${this.cookLogId ? html`<br />${t("editor.from_cooking")}` : nothing}
      </p>
      <div class="layout">
        <div class="card">
          <label for="title">${t("draft.title")}</label>
          <input id="title" .value=${f.title} @input=${(e: Event) => this.set("title", value(e))} />
          <label for="desc">${t("draft.description")}</label>
          <input id="desc" .value=${f.description} @input=${(e: Event) => this.set("description", value(e))} />
          <div class="nums">
            ${(
              [
                ["servings", "draft.servings"],
                ["prep_time", "draft.prep"],
                ["cook_time", "draft.cook"],
                ["total_time", "draft.total"],
              ] as const
            ).map(
              ([key, label]) =>
                html`<div>
                  <label for=${key}>${t(label)}</label>
                  <input
                    id=${key}
                    inputmode="decimal"
                    .value=${f[key]}
                    @input=${(e: Event) => this.set(key, value(e))}
                  />
                </div>`,
            )}
            <div>
              <label for="unit">${t("draft.servings_unit")}</label>
              <input id="unit" .value=${f.servings_unit} @input=${(e: Event) => this.set("servings_unit", value(e))} />
            </div>
          </div>
          <label for="ing">${t("draft.ingredients")}</label>
          <textarea
            id="ing"
            class="ing"
            .value=${f.ingredients}
            @input=${(e: Event) => this.set("ingredients", value(e))}
          ></textarea>
          <label>${t("draft.categories")}</label>
          <rb-category-picker
            .tree=${this._tree}
            .selected=${f.category_ids}
            @change=${(e: CustomEvent<number[]>) => this.set("category_ids", e.detail)}
          ></rb-category-picker>
          <label for="tags">${t("draft.tags")}</label>
          <input id="tags" .value=${f.tags} @input=${(e: Event) => this.set("tags", value(e))} />
        </div>
        <div class="card">
          <h2>${t("recipe.steps")}</h2>
          ${f.steps.map((step, i) => this.renderStep(step, i, f.steps.length))}
          <button @click=${() => this.set("steps", [...f.steps, { text: "", timer: "" }])}>
            <rb-icon .path=${mdiPlus}></rb-icon>${t("editor.add_step")}
          </button>
          <label for="label">${t("editor.label")}</label>
          <input
            id="label"
            .value=${f.label}
            placeholder=${t("editor.label_placeholder")}
            @input=${(e: Event) => this.set("label", value(e))}
          />
          <label for="note">${t("editor.change_note")}</label>
          <input
            id="note"
            .value=${f.change_note}
            placeholder=${t("editor.change_note_placeholder")}
            @input=${(e: Event) => this.set("change_note", value(e))}
          />
        </div>
      </div>
      <div class="actions">
        <button ?disabled=${this._busy} @click=${back}>${t("common.cancel")}</button>
        <button class="primary" ?disabled=${this._busy} @click=${this.save}>
          <rb-icon .path=${mdiContentSave}></rb-icon>${t("editor.save")}
        </button>
      </div>
    `;
  }

  private renderStep(step: EditorForm["steps"][number], i: number, count: number) {
    const { t } = this.ctx;
    const seconds = minutesToSeconds(step.timer);
    return html`<div class="step">
      <textarea
        aria-label=${t("timer.step", { n: i + 1 })}
        .value=${step.text}
        @input=${(e: Event) => this.setStep(i, { text: (e.target as HTMLTextAreaElement).value })}
      ></textarea>
      <div class="tools">
        <span class="num">${t("timer.step", { n: i + 1 })}</span>
        <span class="timer" title=${t("editor.timer_hint")}>
          <rb-icon .path=${mdiTimerOutline}></rb-icon>
          <input
            inputmode="decimal"
            aria-label=${t("editor.timer")}
            placeholder=${t("editor.timer_auto")}
            .value=${step.timer}
            @input=${(e: Event) => this.setStep(i, { timer: (e.target as HTMLInputElement).value })}
          />
          ${t("editor.minutes")}${seconds === 0 ? html` (${t("editor.no_timer")})` : nothing}
        </span>
        <button class="icon" aria-label=${t("import.move_up")} ?disabled=${i === 0} @click=${() => this.moveStep(i, -1)}>
          <rb-icon .path=${mdiArrowUp}></rb-icon>
        </button>
        <button
          class="icon"
          aria-label=${t("import.move_down")}
          ?disabled=${i === count - 1}
          @click=${() => this.moveStep(i, 1)}
        >
          <rb-icon .path=${mdiArrowDown}></rb-icon>
        </button>
        <button
          class="icon"
          aria-label=${t("import.remove")}
          @click=${() => this.set("steps", this._form!.steps.filter((_, k) => k !== i))}
        >
          <rb-icon .path=${mdiClose}></rb-icon>
        </button>
      </div>
    </div>`;
  }
}

if (!customElements.get("rb-recipe-editor")) customElements.define("rb-recipe-editor", RbRecipeEditor);
