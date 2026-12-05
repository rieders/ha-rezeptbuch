import {
  mdiArrowDown,
  mdiArrowUp,
  mdiChevronDown,
  mdiChevronRight,
  mdiDelete,
  mdiDragVertical,
  mdiFolderMoveOutline,
  mdiPencil,
  mdiPlus,
} from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";
import { type MoveTarget, categoryColor, dropTarget, moveParents, nodeMap, shiftTarget } from "../categories";
import type { PanelContext } from "../context";
import { errorText } from "../i18n";
import { dialogStyles, shared } from "../styles";
import type { Category, CategoryTree } from "../types";
import "./rb-cat-icon";
import "./rb-icon";

const EXPANDED_KEY = "rezeptbuch.expanded_categories";

function loadExpanded(): Set<number> {
  try {
    return new Set(JSON.parse(localStorage.getItem(EXPANDED_KEY) ?? "[]") as number[]);
  } catch {
    return new Set();
  }
}

type Dialog =
  | { kind: "edit"; id: number | null; parentId: number | null; name: string; icon: string; color: string }
  | { kind: "move"; id: number }
  | { kind: "delete"; id: number };

/**
 * Kategoriebaum: auf-/zuklappbar, mit Anzahl, Icon und Farbe. Event "select" (detail: "" | "none" | ID).
 * Im Verwaltungsmodus: anlegen, umbenennen, Icon/Farbe, löschen; verschieben per Drag & Drop
 * oder (Touch/Tastatur) über Pfeile und „Verschieben nach…“. Verschieben/Löschen nur für Admins.
 * Nach Änderungen Event "changed".
 */
export class RbCategoryTree extends LitElement {
  static override properties = {
    ctx: { attribute: false },
    tree: { attribute: false },
    selected: { type: String },
    _expanded: { state: true },
    _manage: { state: true },
    _dialog: { state: true },
    _drag: { state: true },
    _drop: { state: true },
    _busy: { state: true },
  };
  declare ctx: PanelContext;
  declare tree: CategoryTree | null;
  declare selected: string;
  declare _expanded: Set<number>;
  declare _manage: boolean;
  declare _dialog: Dialog | null;
  declare _drag: number | null;
  declare _drop: { id: number | null; mode: "before" | "after" | "inside" } | null;
  declare _busy: boolean;

  constructor() {
    super();
    this.tree = null;
    this.selected = "";
    this._expanded = loadExpanded();
    this._manage = false;
    this._dialog = null;
    this._drag = null;
    this._drop = null;
    this._busy = false;
  }

  private get admin(): boolean {
    return !!this.ctx.info?.is_admin;
  }

  private toggle(id: number) {
    const next = new Set(this._expanded);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    this._expanded = next;
    try {
      localStorage.setItem(EXPANDED_KEY, JSON.stringify([...next]));
    } catch {
      /* privater Modus */
    }
  }

  private select(value: string) {
    this.dispatchEvent(new CustomEvent("select", { detail: value }));
  }

  private async run(fn: () => Promise<unknown>) {
    this._busy = true;
    try {
      await fn();
      this._dialog = null;
      this.dispatchEvent(new CustomEvent("changed"));
    } catch (err) {
      this.ctx.toast(errorText(this.ctx.t, this.ctx.fail(err)));
    } finally {
      this._busy = false;
    }
  }

  private move(id: number, target: MoveTarget | null) {
    if (!target) return;
    if (target.parentId !== null) {
      const next = new Set(this._expanded);
      next.add(target.parentId);
      this._expanded = next;
    }
    void this.run(() => this.ctx.api.moveCategory(id, target.parentId, target.position));
  }

  // --- Drag & Drop (Maus; Touch nutzt die Pfeile bzw. „Verschieben nach…“) ---

  private dragOver(e: DragEvent, id: number | null) {
    if (this._drag === null) return;
    let mode: "before" | "after" | "inside" = "inside";
    if (id !== null) {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const y = (e.clientY - rect.top) / rect.height;
      mode = y < 0.25 ? "before" : y > 0.75 ? "after" : "inside";
    }
    const nodes = this.tree?.categories ?? [];
    if (!dropTarget(nodes, this._drag, id, mode)) {
      this._drop = null;
      return;
    }
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
    if (this._drop?.id !== id || this._drop.mode !== mode) this._drop = { id, mode };
  }

  private dropOn(e: DragEvent) {
    e.preventDefault();
    const drag = this._drag;
    const drop = this._drop;
    this._drag = null;
    this._drop = null;
    if (drag === null || !drop) return;
    this.move(drag, dropTarget(this.tree?.categories ?? [], drag, drop.id, drop.mode));
  }

  static override styles = [
    shared,
    dialogStyles,
    css`
      :host {
        display: block;
      }
      .head {
        display: flex;
        align-items: center;
        gap: 4px;
        margin-bottom: 4px;
      }
      .head h2 {
        flex: 1;
        margin: 0;
        font-size: 1.05rem;
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      .item {
        display: flex;
        align-items: center;
        gap: 2px;
        min-height: 44px;
        border-radius: 8px;
        border: 2px solid transparent;
        --rb-icon-size: 20px;
      }
      .item.sel {
        background: color-mix(in srgb, var(--primary-color) 14%, transparent);
      }
      .item.drop-inside {
        border-color: var(--primary-color);
      }
      .item.drop-before {
        border-top-color: var(--primary-color);
      }
      .item.drop-after {
        border-bottom-color: var(--primary-color);
      }
      .item.dragging {
        opacity: 0.4;
      }
      .twist {
        min-width: 32px;
        min-height: 40px;
        padding: 0;
        border: none;
        background: none;
        color: var(--secondary-text-color);
      }
      .twist.empty {
        visibility: hidden;
      }
      .name {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 40px;
        padding: 0 6px;
        border: none;
        background: none;
        color: var(--primary-text-color);
        font: inherit;
        text-align: left;
        cursor: pointer;
        border-radius: 8px;
      }
      .name span.txt {
        flex: 1;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .count {
        color: var(--secondary-text-color);
        font-size: 0.85rem;
      }
      .item.manage {
        flex-wrap: wrap;
      }
      .tools {
        display: flex;
        flex-wrap: wrap;
        flex-basis: 100%;
        padding-left: 20px;
        margin-top: -6px;
        flex-wrap: nowrap;
      }
      .tools button {
        min-width: 34px;
        min-height: 36px;
        padding: 0;
        border: none;
        background: none;
        --rb-icon-size: 18px;
        color: var(--secondary-text-color);
      }
      .handle {
        cursor: grab;
        color: var(--secondary-text-color);
        display: inline-flex;
        padding: 0 2px;
      }
      .root-drop {
        margin-top: 6px;
        padding: 8px;
        border: 2px dashed var(--divider-color);
        border-radius: 8px;
        text-align: center;
        font-size: 0.85rem;
      }
      .root-drop.active {
        border-color: var(--primary-color);
      }
      .swatches {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
      }
      .swatch {
        width: 32px;
        height: 32px;
        min-height: 32px;
        padding: 0;
        border-radius: 50%;
        border: 2px solid var(--divider-color);
      }
      .swatch[aria-pressed="true"] {
        border-color: var(--primary-text-color);
      }
      input[type="color"] {
        width: 44px;
        padding: 2px;
      }
      .targets {
        max-height: 50vh;
        overflow: auto;
      }
      .targets button {
        width: 100%;
        justify-content: flex-start;
        border: none;
        border-radius: 8px;
      }
    `,
  ];

  override render() {
    const { t } = this.ctx;
    const tr = this.tree;
    if (!tr) return nothing;
    return html`
      <div class="head">
        <h2>${t("list.category")}</h2>
        ${this._manage
          ? html`<button
              class="icon"
              aria-label=${t("cats.add")}
              title=${t("cats.add")}
              @click=${() => (this._dialog = { kind: "edit", id: null, parentId: null, name: "", icon: "", color: "" })}
            >
              <rb-icon .path=${mdiPlus}></rb-icon>
            </button>`
          : nothing}
        <button aria-pressed=${this._manage} @click=${() => (this._manage = !this._manage)}>
          ${this._manage ? t("cats.done") : t("cats.manage")}
        </button>
      </div>
      <ul role="tree" aria-label=${t("list.category")}>
        <li>${this.plainItem("", t("list.all_categories"), tr.total)}</li>
        ${tr.categories.map((c) => this.renderNode(c, 0))}
        <li>${this.plainItem("none", t("list.uncategorized"), tr.uncategorized)}</li>
      </ul>
      ${this._manage && this.admin && this._drag !== null
        ? html`<div
            class="root-drop muted ${this._drop?.id === null ? "active" : ""}"
            @dragover=${(e: DragEvent) => this.dragOver(e, null)}
            @drop=${this.dropOn}
          >
            ${t("cats.drop_root")}
          </div>`
        : nothing}
      ${this._manage && !this.admin ? html`<p class="muted">${t("cats.admin_only")}</p>` : nothing}
      ${this._dialog ? this.renderDialog(this._dialog) : nothing}
    `;
  }

  private plainItem(value: string, label: string, count: number) {
    return html`<div class="item ${this.selected === value ? "sel" : ""}">
      <span class="twist empty"></span>
      <button class="name" role="treeitem" aria-selected=${this.selected === value} @click=${() => this.select(value)}>
        <span class="txt">${label}</span><span class="count">${count}</span>
      </button>
    </div>`;
  }

  private renderNode(c: Category, depth: number): unknown {
    const { t } = this.ctx;
    const open = this._expanded.has(c.id);
    const value = String(c.id);
    const drop = this._drop?.id === c.id ? `drop-${this._drop.mode}` : "";
    const canDrag = this._manage && this.admin;
    return html`<li>
      <div
        class="item ${this._manage ? "manage" : ""} ${this.selected === value ? "sel" : ""} ${drop} ${
          this._drag === c.id ? "dragging" : ""
        }"
        style=${`padding-left:${depth * 16}px`}
        draggable=${canDrag ? "true" : "false"}
        @dragstart=${(e: DragEvent) => {
          if (!canDrag) return;
          this._drag = c.id;
          e.dataTransfer?.setData("text/plain", value);
          if (e.dataTransfer) e.dataTransfer.effectAllowed = "move";
        }}
        @dragend=${() => {
          this._drag = null;
          this._drop = null;
        }}
        @dragover=${(e: DragEvent) => this.dragOver(e, c.id)}
        @dragleave=${() => this._drop?.id === c.id && (this._drop = null)}
        @drop=${this.dropOn}
      >
        ${canDrag ? html`<span class="handle" aria-hidden="true"><rb-icon .path=${mdiDragVertical}></rb-icon></span>` : nothing}
        <button
          class="twist ${c.children.length ? "" : "empty"}"
          aria-label=${open ? t("cats.collapse") : t("cats.expand")}
          aria-expanded=${open}
          @click=${() => this.toggle(c.id)}
        >
          <rb-icon .path=${open ? mdiChevronDown : mdiChevronRight}></rb-icon>
        </button>
        <button class="name" role="treeitem" aria-selected=${this.selected === value} @click=${() => this.select(value)}>
          <rb-cat-icon .icon=${c.icon} style=${`color:${categoryColor(c)}`}></rb-cat-icon>
          <span class="txt">${c.name}</span><span class="count">${c.count_total}</span>
        </button>
        ${this._manage ? this.renderTools(c) : nothing}
      </div>
      ${open && c.children.length
        ? html`<ul role="group">${c.children.map((ch) => this.renderNode(ch, depth + 1))}</ul>`
        : nothing}
    </li>`;
  }

  private renderTools(c: Category) {
    const { t } = this.ctx;
    const nodes = this.tree?.categories ?? [];
    return html`<span class="tools">
      <button
        aria-label=${t("cats.add_sub")}
        title=${t("cats.add_sub")}
        @click=${() => (this._dialog = { kind: "edit", id: null, parentId: c.id, name: "", icon: "", color: "" })}
      >
        <rb-icon .path=${mdiPlus}></rb-icon>
      </button>
      <button
        aria-label=${t("cats.edit")}
        title=${t("cats.edit")}
        @click=${() =>
          (this._dialog = {
            kind: "edit",
            id: c.id,
            parentId: c.parent_id,
            name: c.name,
            icon: c.icon ?? "",
            color: c.color ?? "",
          })}
      >
        <rb-icon .path=${mdiPencil}></rb-icon>
      </button>
      ${this.admin
        ? html`<button
              aria-label=${t("import.move_up")}
              ?disabled=${this._busy || !shiftTarget(nodes, c.id, -1)}
              @click=${() => this.move(c.id, shiftTarget(nodes, c.id, -1))}
            >
              <rb-icon .path=${mdiArrowUp}></rb-icon>
            </button>
            <button
              aria-label=${t("import.move_down")}
              ?disabled=${this._busy || !shiftTarget(nodes, c.id, 1)}
              @click=${() => this.move(c.id, shiftTarget(nodes, c.id, 1))}
            >
              <rb-icon .path=${mdiArrowDown}></rb-icon>
            </button>
            <button
              aria-label=${t("cats.move")}
              title=${t("cats.move")}
              @click=${() => (this._dialog = { kind: "move", id: c.id })}
            >
              <rb-icon .path=${mdiFolderMoveOutline}></rb-icon>
            </button>
            <button
              aria-label=${t("common.delete")}
              title=${t("common.delete")}
              @click=${() => (this._dialog = { kind: "delete", id: c.id })}
            >
              <rb-icon .path=${mdiDelete}></rb-icon>
            </button>`
        : nothing}
    </span>`;
  }

  private renderDialog(d: Dialog) {
    const { t } = this.ctx;
    const nodes = this.tree?.categories ?? [];
    const cat = d.id !== null ? nodeMap(nodes).get(d.id) : undefined;
    const close = () => (this._dialog = null);
    let body: unknown;
    if (d.kind === "edit") {
      const set = (changes: Partial<typeof d>) => (this._dialog = { ...d, ...changes });
      const parent = d.parentId !== null ? nodeMap(nodes).get(d.parentId) : undefined;
      const colors = ["#e65100", "#c62828", "#ad1457", "#6a1b9a", "#1565c0", "#00838f", "#2e7d32", "#9e9d24", "#6d4c41", "#546e7a"];
      const save = () => {
        const name = d.name.trim();
        if (!name) return;
        void this.run(() =>
          d.id === null
            ? this.ctx.api.createCategory(name, d.parentId, d.icon.trim() || null, d.color || null)
            : this.ctx.api.updateCategory(d.id, { name, icon: d.icon.trim(), color: d.color }),
        );
      };
      body = html`<h2>${d.id === null ? t("cats.add") : t("cats.edit")}</h2>
        ${parent ? html`<p class="muted">${t("cats.below", { name: parent.name })}</p>` : nothing}
        <label for="cat-name">${t("cats.name")}</label>
        <input
          id="cat-name"
          .value=${d.name}
          @input=${(e: Event) => set({ name: (e.target as HTMLInputElement).value })}
          @keydown=${(e: KeyboardEvent) => e.key === "Enter" && save()}
        />
        <label for="cat-icon">${t("cats.icon")}</label>
        <div class="row" style="flex-wrap:nowrap">
          <rb-cat-icon .icon=${d.icon || null} style=${d.color ? `color:${d.color}` : ""}></rb-cat-icon>
          <input
            id="cat-icon"
            class="grow"
            style="width:auto;min-width:0"
            placeholder="mdi:pasta"
            .value=${d.icon}
            @input=${(e: Event) => set({ icon: (e.target as HTMLInputElement).value })}
          />
        </div>
        <p class="muted">${t("cats.icon_hint")}</p>
        <label>${t("cats.color")}</label>
        <div class="swatches">
          <button class="swatch" aria-pressed=${!d.color} title=${t("cats.no_color")} @click=${() => set({ color: "" })}>
            ✕
          </button>
          ${colors.map(
            (c) =>
              html`<button
                class="swatch"
                style=${`background:${c}`}
                aria-label=${c}
                aria-pressed=${d.color.toLowerCase() === c}
                @click=${() => set({ color: c })}
              ></button>`,
          )}
          <input
            type="color"
            aria-label=${t("cats.color")}
            .value=${d.color || "#888888"}
            @input=${(e: Event) => set({ color: (e.target as HTMLInputElement).value })}
          />
        </div>
        <div class="actions">
          <button @click=${close}>${t("common.cancel")}</button>
          <button class="primary" ?disabled=${this._busy || !d.name.trim()} @click=${save}>${t("common.save")}</button>
        </div>`;
    } else if (d.kind === "move") {
      body = html`<h2>${t("cats.move_title", { name: cat?.name ?? "" })}</h2>
        <div class="targets">
          ${moveParents(nodes, d.id).map((p) => {
            const current = (cat?.parent_id ?? null) === (p?.id ?? null);
            return html`<button
              ?disabled=${this._busy || current}
              @click=${() => this.move(d.id, dropTarget(nodes, d.id, p?.id ?? null, "inside"))}
            >
              ${p ? html`<rb-cat-icon .icon=${p.icon}></rb-cat-icon> ${this.pathLabel(p.id)}` : t("cats.top_level")}
              ${current ? html`<span class="muted">(${t("cats.current")})</span>` : nothing}
            </button>`;
          })}
        </div>
        <div class="actions"><button @click=${close}>${t("common.cancel")}</button></div>`;
    } else {
      body = html`<h2>${t("cats.delete_title", { name: cat?.name ?? "" })}</h2>
        <p>${t("cats.delete_text", { n: cat?.count ?? 0 })}</p>
        <div class="actions">
          <button @click=${close}>${t("common.cancel")}</button>
          <button
            class="danger"
            ?disabled=${this._busy}
            @click=${() =>
              this.run(async () => {
                await this.ctx.api.deleteCategory(d.id);
                if (this.selected === String(d.id)) this.select("");
              })}
          >
            ${t("common.delete")}
          </button>
        </div>`;
    }
    return html`<div class="backdrop" @click=${(e: Event) => e.target === e.currentTarget && close()}>
      <div class="dialog" role="dialog">${body}</div>
    </div>`;
  }

  private pathLabel(id: number): string {
    const parts: string[] = [];
    const map = nodeMap(this.tree?.categories ?? []);
    let node = map.get(id);
    while (node) {
      parts.unshift(node.name);
      node = node.parent_id !== null ? map.get(node.parent_id) : undefined;
    }
    return parts.join(" › ");
  }
}

if (!customElements.get("rb-category-tree")) customElements.define("rb-category-tree", RbCategoryTree);
