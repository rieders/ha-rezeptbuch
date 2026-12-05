import { LitElement, css, html } from "lit";
import { COVER_RATIO, type Corner, fitRatio, initialBox, moveBox, resizeBox } from "../crop";
import type { Translate } from "../i18n";
import { dialogStyles, shared } from "../styles";
import type { Box } from "../types";

/** Dialog: Ausschnitt eines Bildes wählen (Ziehen = verschieben, Ecken = Größe). Event "crop" mit Box. */
export class RbCropper extends LitElement {
  static override properties = {
    t: { attribute: false },
    src: { type: String },
    box: { attribute: false },
    _box: { state: true },
    _ratio: { state: true },
    _aspect: { state: true },
  };
  declare t: Translate;
  declare src: string;
  declare box: Box | null;
  declare _box: Box | null;
  declare _ratio: number | null;
  declare _aspect: number;
  private _drag: { mode: "move" | Corner; x: number; y: number; start: Box; id: number } | null = null;

  constructor() {
    super();
    this.box = null;
    this._box = null;
    this._ratio = COVER_RATIO;
    this._aspect = 1;
  }

  private onLoad(e: Event) {
    const img = e.target as HTMLImageElement;
    this._aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
    this._box = this.box ? fitRatio(this.box, this._ratio, this._aspect) : initialBox(this._aspect, this._ratio);
  }

  private down(e: PointerEvent, mode: "move" | Corner) {
    if (!this._box) return;
    e.preventDefault();
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    this._drag = { mode, x: e.clientX, y: e.clientY, start: this._box, id: e.pointerId };
  }

  private move(e: PointerEvent) {
    const d = this._drag;
    if (!d || d.id !== e.pointerId) return;
    const frame = this.renderRoot.querySelector(".frame") as HTMLElement | null;
    if (!frame) return;
    const dx = (e.clientX - d.x) / frame.clientWidth;
    const dy = (e.clientY - d.y) / frame.clientHeight;
    this._box =
      d.mode === "move" ? moveBox(d.start, dx, dy) : resizeBox(d.start, d.mode, dx, dy, this._ratio, this._aspect);
  }

  private up(e: PointerEvent) {
    if (this._drag?.id === e.pointerId) this._drag = null;
  }

  private setRatio(ratio: number | null) {
    this._ratio = ratio;
    if (this._box) this._box = fitRatio(this._box, ratio, this._aspect);
  }

  private done(box: Box | null) {
    this.dispatchEvent(new CustomEvent(box ? "crop" : "cancel", { detail: box }));
  }

  static override styles = [
    shared,
    dialogStyles,
    css`
      .stage {
        display: flex;
        justify-content: center;
        touch-action: none;
        user-select: none;
      }
      .frame {
        position: relative;
        display: inline-block;
        line-height: 0;
      }
      .frame img {
        max-width: 100%;
        max-height: 65vh;
        display: block;
        pointer-events: none;
      }
      .box {
        position: absolute;
        box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.55);
        outline: 2px solid #fff;
        cursor: move;
        touch-action: none;
      }
      .frame {
        overflow: hidden;
      }
      .h {
        position: absolute;
        width: 28px;
        height: 28px;
        margin: -14px;
        border-radius: 50%;
        background: #fff;
        border: 2px solid var(--primary-color);
        touch-action: none;
      }
      .nw {
        left: 0;
        top: 0;
        cursor: nwse-resize;
      }
      .ne {
        right: 0;
        top: 0;
        margin-right: -14px;
        cursor: nesw-resize;
      }
      .sw {
        left: 0;
        bottom: 0;
        margin-bottom: -14px;
        cursor: nesw-resize;
      }
      .se {
        right: 0;
        bottom: 0;
        margin-right: -14px;
        margin-bottom: -14px;
        cursor: nwse-resize;
      }
      button[aria-pressed="true"] {
        border-color: var(--primary-color);
        color: var(--primary-color);
      }
    `,
  ];

  override render() {
    const t = this.t;
    const b = this._box;
    const pct = (v: number) => `${(v * 100).toFixed(3)}%`;
    return html`<div class="backdrop" @pointermove=${this.move} @pointerup=${this.up} @pointercancel=${this.up}>
      <div class="dialog" role="dialog" aria-label=${t("crop.title")}>
        <h2>${t("crop.title")}</h2>
        <p class="muted">${t("crop.hint")}</p>
        <div class="stage">
          <div class="frame">
            <img src=${this.src} alt="" @load=${this.onLoad} />
            ${b
              ? html`<div
                  class="box"
                  style=${`left:${pct(b[0])};top:${pct(b[1])};width:${pct(b[2] - b[0])};height:${pct(b[3] - b[1])}`}
                  @pointerdown=${(e: PointerEvent) => this.down(e, "move")}
                >
                  ${(["nw", "ne", "sw", "se"] as const).map(
                    (c) => html`<span class="h ${c}" @pointerdown=${(e: PointerEvent) => this.down(e, c)}></span>`,
                  )}
                </div>`
              : ""}
          </div>
        </div>
        <div class="actions">
          <button aria-pressed=${this._ratio === COVER_RATIO} @click=${() => this.setRatio(COVER_RATIO)}>4:3</button>
          <button aria-pressed=${this._ratio === null} @click=${() => this.setRatio(null)}>${t("crop.free")}</button>
          <span class="grow"></span>
          <button @click=${() => this.done(null)}>${t("common.cancel")}</button>
          <button class="primary" ?disabled=${!b} @click=${() => this.done(b)}>${t("crop.apply")}</button>
        </div>
      </div>
    </div>`;
  }
}

if (!customElements.get("rb-cropper")) customElements.define("rb-cropper", RbCropper);
