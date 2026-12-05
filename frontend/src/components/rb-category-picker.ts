import { LitElement, css, html } from "lit";
import { flattenCategories } from "../context";
import { shared } from "../styles";
import type { CategoryTree } from "../types";
import "./rb-cat-icon";

/** Kategorien als eingerückte Checkbox-Liste; Event "change" mit den gewählten IDs. */
export class RbCategoryPicker extends LitElement {
  static override properties = { tree: { attribute: false }, selected: { attribute: false } };
  declare tree: CategoryTree | null;
  declare selected: number[];

  constructor() {
    super();
    this.tree = null;
    this.selected = [];
  }

  static override styles = [
    shared,
    css`
      .cats {
        max-height: 280px;
        overflow: auto;
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        padding: 4px 8px;
      }
      label {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 40px;
        margin: 0;
        color: var(--primary-text-color);
        font-size: 1rem;
        --rb-icon-size: 20px;
      }
      input {
        width: 22px;
        min-height: 22px;
        flex: none;
      }
    `,
  ];

  private toggle(id: number, on: boolean) {
    const ids = this.selected.filter((x) => x !== id);
    this.selected = on ? [...ids, id] : ids;
    this.dispatchEvent(new CustomEvent("change", { detail: this.selected }));
  }

  override render() {
    const items = this.tree ? flattenCategories(this.tree.categories) : [];
    return html`<div class="cats">
      ${items.map(
        ({ category, depth }) =>
          html`<label style=${`padding-left:${depth * 20}px`}>
            <input
              type="checkbox"
              .checked=${this.selected.includes(category.id)}
              @change=${(e: Event) => this.toggle(category.id, (e.target as HTMLInputElement).checked)}
            />
            ${category.icon ? html`<rb-cat-icon .icon=${category.icon}></rb-cat-icon>` : ""} ${category.name}
          </label>`,
      )}
    </div>`;
  }
}

if (!customElements.get("rb-category-picker")) customElements.define("rb-category-picker", RbCategoryPicker);
