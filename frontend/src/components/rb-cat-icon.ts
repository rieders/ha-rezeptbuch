import { mdiFolderOutline } from "@mdi/js";
import { LitElement, css, html } from "lit";
import "./rb-icon";

/** Kategorie-Icon ("mdi:cake"). Nutzt HAs <ha-icon> (im Frontend vorhanden), sonst ein Ordner-Symbol. */
export class RbCatIcon extends LitElement {
  static override properties = { icon: { type: String } };
  declare icon: string | null;

  static override styles = css`
    :host {
      display: inline-flex;
      --mdc-icon-size: var(--rb-icon-size, 24px);
      width: var(--rb-icon-size, 24px);
      height: var(--rb-icon-size, 24px);
      align-items: center;
      justify-content: center;
      flex: none;
    }
  `;

  override render() {
    if (this.icon && this.icon.includes(":") && customElements.get("ha-icon")) {
      return html`<ha-icon .icon=${this.icon}></ha-icon>`;
    }
    return html`<rb-icon .path=${mdiFolderOutline}></rb-icon>`;
  }
}

if (!customElements.get("rb-cat-icon")) customElements.define("rb-cat-icon", RbCatIcon);
