import { mdiChevronLeft, mdiChevronRight, mdiClose, mdiMagnifyMinusOutline, mdiMagnifyPlusOutline } from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";
import type { Translate } from "../i18n";
import { shared } from "../styles";
import { IDENTITY, type ZoomState, panBy, zoomAt } from "../zoom";
import "./rb-icon";

/** Vollbild-Bildansicht: Zoom per Pinch, Mausrad, Doppeltipp oder Knöpfen; Wischen = nächstes Bild. */
export class RbLightbox extends LitElement {
  static override properties = {
    t: { attribute: false },
    images: { attribute: false },
    index: { type: Number },
    _z: { state: true },
  };
  declare t: Translate;
  declare images: { url: string | null; label?: string }[];
  declare index: number;
  declare _z: ZoomState;
  private _pointers = new Map<number, { x: number; y: number }>();
  private _start: { x: number; y: number; t: number } | null = null;
  private _lastTap = 0;
  private _onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") this.close();
    else if (e.key === "ArrowRight") this.go(1);
    else if (e.key === "ArrowLeft") this.go(-1);
  };

  constructor() {
    super();
    this.images = [];
    this.index = 0;
    this._z = IDENTITY;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("keydown", this._onKey);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("keydown", this._onKey);
  }

  private get stage(): HTMLElement | null {
    return this.renderRoot.querySelector(".stage");
  }

  private rel(x: number, y: number): [number, number, number, number] {
    const r = this.stage?.getBoundingClientRect();
    if (!r) return [0, 0, 1, 1];
    return [x - r.left - r.width / 2, y - r.top - r.height / 2, r.width, r.height];
  }

  private close() {
    this.dispatchEvent(new Event("close"));
  }

  private go(delta: number) {
    const next = this.index + delta;
    if (next < 0 || next >= this.images.length) return;
    this.index = next;
    this._z = IDENTITY;
  }

  private zoom(factor: number, x?: number, y?: number) {
    const [rx, ry, w, h] = this.rel(x ?? 0, y ?? 0);
    const centre = x === undefined || y === undefined;
    this._z = zoomAt(this._z, factor, centre ? 0 : rx, centre ? 0 : ry, w, h);
  }

  private onWheel(e: WheelEvent) {
    e.preventDefault();
    this.zoom(e.deltaY < 0 ? 1.2 : 1 / 1.2, e.clientX, e.clientY);
  }

  private onDown(e: PointerEvent) {
    if ((e.target as HTMLElement).closest("button")) return; // Knöpfe sollen ihr click bekommen
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    this._pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this._pointers.size === 1) this._start = { x: e.clientX, y: e.clientY, t: Date.now() };
  }

  private onMove(e: PointerEvent) {
    const prev = this._pointers.get(e.pointerId);
    if (!prev) return;
    if (this._pointers.size === 2) {
      const [a, b] = [...this._pointers.values()];
      const before = Math.hypot(a.x - b.x, a.y - b.y);
      this._pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const [c, d] = [...this._pointers.values()];
      const after = Math.hypot(c.x - d.x, c.y - d.y);
      if (before > 0) this.zoom(after / before, (c.x + d.x) / 2, (c.y + d.y) / 2);
      this._start = null;
      return;
    }
    this._pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this._z.scale > 1) {
      const [, , w, h] = this.rel(0, 0);
      this._z = panBy(this._z, e.clientX - prev.x, e.clientY - prev.y, w, h);
    }
  }

  private onUp(e: PointerEvent) {
    this._pointers.delete(e.pointerId);
    const s = this._start;
    if (!s || this._pointers.size) return;
    this._start = null;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (this._z.scale === 1 && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      this.go(dx < 0 ? 1 : -1);
      return;
    }
    if (Math.hypot(dx, dy) < 10 && Date.now() - s.t < 300) {
      const now = Date.now();
      if (now - this._lastTap < 320) {
        if (this._z.scale > 1) this._z = IDENTITY;
        else this.zoom(2.5, e.clientX, e.clientY);
        this._lastTap = 0;
      } else this._lastTap = now;
    }
  }

  static override styles = [
    shared,
    css`
      :host {
        position: fixed;
        inset: 0;
        z-index: 20;
        background: #000;
        color: #fff;
        display: flex;
        flex-direction: column;
      }
      .bar {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 6px;
        padding-top: calc(6px + env(safe-area-inset-top, 0));
      }
      .bar button {
        color: #fff;
      }
      .bar .label {
        flex: 1;
        margin-left: 8px;
      }
      .stage {
        flex: 1;
        min-height: 0;
        overflow: hidden;
        touch-action: none;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
      }
      .stage img {
        position: absolute;
        inset: 0;
        margin: auto;
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        user-select: none;
        -webkit-user-drag: none;
        will-change: transform;
      }
      .nav {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        background: rgba(0, 0, 0, 0.4);
        color: #fff;
      }
      .prev {
        left: 8px;
      }
      .next {
        right: 8px;
      }
    `,
  ];

  override render() {
    const t = this.t;
    const img = this.images[this.index];
    const z = this._z;
    return html`
      <div class="bar">
        <span class="label">
          ${img?.label ?? ""}${this.images.length > 1 ? ` (${this.index + 1}/${this.images.length})` : ""}
        </span>
        <button class="icon" aria-label=${t("lightbox.zoom_out")} @click=${() => this.zoom(1 / 1.5)}>
          <rb-icon .path=${mdiMagnifyMinusOutline}></rb-icon>
        </button>
        <button class="icon" aria-label=${t("lightbox.zoom_in")} @click=${() => this.zoom(1.5)}>
          <rb-icon .path=${mdiMagnifyPlusOutline}></rb-icon>
        </button>
        <button class="icon" aria-label=${t("common.close")} @click=${this.close}>
          <rb-icon .path=${mdiClose}></rb-icon>
        </button>
      </div>
      <div
        class="stage"
        @wheel=${this.onWheel}
        @pointerdown=${this.onDown}
        @pointermove=${this.onMove}
        @pointerup=${this.onUp}
        @pointercancel=${this.onUp}
      >
        ${img?.url
          ? html`<img
              src=${img.url}
              alt=${img.label ?? ""}
              draggable="false"
              style=${`transform: translate(${z.x}px, ${z.y}px) scale(${z.scale})`}
            />`
          : nothing}
        ${this.index > 0
          ? html`<button class="icon nav prev" aria-label=${t("lightbox.prev")} @click=${() => this.go(-1)}>
              <rb-icon .path=${mdiChevronLeft}></rb-icon>
            </button>`
          : nothing}
        ${this.index < this.images.length - 1
          ? html`<button class="icon nav next" aria-label=${t("lightbox.next")} @click=${() => this.go(1)}>
              <rb-icon .path=${mdiChevronRight}></rb-icon>
            </button>`
          : nothing}
      </div>
    `;
  }
}

if (!customElements.get("rb-lightbox")) customElements.define("rb-lightbox", RbLightbox);
