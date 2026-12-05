import { mdiClockOutline, mdiFileTreeOutline, mdiFilterVariant, mdiMagnify, mdiSilverwareForkKnife } from "@mdi/js";
import { LitElement, css, html, nothing } from "lit";
import { categoryColor, pathTo, placeholderRoot, rootMap } from "../categories";
import "../components/rb-cat-icon";
import "../components/rb-category-tree";
import "../components/rb-icon";
import "../components/rb-stars";
import type { PanelContext } from "../context";
import { formatMinutes } from "../format";
import { errorText } from "../i18n";
import { type ListFilter, extraFilterCount, listFilter, listQuery } from "../list-filter";
import { shared } from "../styles";
import type { Category, CategoryTree, Draft, RecipeSummary } from "../types";

const PAGE = 60;
const lastFilter = listFilter;

export class RbRecipeList extends LitElement {
  static override properties = {
    ctx: { attribute: false },
    _items: { state: true },
    _total: { state: true },
    _tree: { state: true },
    _tags: { state: true },
    _loading: { state: true },
    _error: { state: true },
    _drafts: { state: true },
    _showTree: { state: true },
    _showFilters: { state: true },
  };
  declare ctx: PanelContext;
  declare _items: RecipeSummary[];
  declare _total: number;
  declare _tree: CategoryTree | null;
  declare _tags: { name: string; count: number }[];
  declare _loading: boolean;
  declare _error: string;
  declare _drafts: Draft[];
  declare _showTree: boolean;
  declare _showFilters: boolean;
  private _timer: ReturnType<typeof setTimeout> | undefined;
  private _roots = new Map<number, Category>();

  constructor() {
    super();
    this._items = [];
    this._total = 0;
    this._tree = null;
    this._tags = [];
    this._loading = false;
    this._error = "";
    this._drafts = [];
    this._showTree = false;
    this._showFilters = extraFilterCount(listFilter) > 0;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    void this.loadMeta();
    void this.load(true);
    void this.ctx.api
      .drafts()
      .then((r) => (this._drafts = r.drafts))
      .catch(() => (this._drafts = []));
  }

  private async loadMeta() {
    try {
      const [tree, tags] = await Promise.all([this.ctx.api.categories(), this.ctx.api.tags()]);
      this._tree = tree;
      this._roots = rootMap(tree.categories);
      this._tags = tags.tags;
    } catch (err) {
      this._error = errorText(this.ctx.t, this.ctx.fail(err));
    }
  }

  private async load(reset: boolean) {
    this._loading = true;
    this._error = "";
    try {
      const result = await this.ctx.api.list({
        ...listQuery(lastFilter),
        limit: PAGE,
        offset: reset ? 0 : this._items.length,
      });
      this._items = reset ? result.items : [...this._items, ...result.items];
      this._total = result.total;
    } catch (err) {
      this._error = errorText(this.ctx.t, this.ctx.fail(err));
    } finally {
      this._loading = false;
    }
  }

  private setFilter<K extends keyof ListFilter>(key: K, value: ListFilter[K], debounce = false) {
    lastFilter[key] = value;
    this.requestUpdate();
    clearTimeout(this._timer);
    if (debounce) this._timer = setTimeout(() => void this.load(true), 300);
    else void this.load(true);
  }

  static override styles = [
    shared,
    css`
      .layout {
        display: grid;
        grid-template-columns: 280px minmax(0, 1fr);
        gap: 16px;
        align-items: start;
      }
      .layout > aside {
        position: sticky;
        z-index: 3;
        top: 0;
        max-height: calc(100vh - 90px);
        overflow: auto;
      }
      .tree-toggle {
        display: none;
      }
      @media (max-width: 900px) {
        .layout {
          grid-template-columns: 1fr;
        }
        .layout > aside {
          position: static;
          max-height: none;
        }
        .layout > aside.closed {
          display: none;
        }
        .tree-toggle {
          display: inline-flex;
        }
      }
      .filters {
        display: flex;
        gap: 8px;
        margin-bottom: 8px;
        flex-wrap: wrap;
        align-items: center;
      }
      .filters .search {
        flex: 1 1 260px;
      }
      .filters select {
        width: auto;
      }
      .more-filters {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
        gap: 8px;
        margin-bottom: 8px;
      }
      .crumbs {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px;
        margin: 4px 0 8px;
      }
      .crumbs a {
        color: var(--primary-color);
        text-decoration: none;
      }
      .crumbs .sep {
        color: var(--secondary-text-color);
      }
      .crumbs label {
        margin: 0 0 0 auto;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: var(--primary-text-color);
        font-size: 0.9rem;
      }
      .crumbs input {
        width: 20px;
        min-height: 20px;
      }
      .badge {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        border-radius: 10px;
        padding: 0 6px;
        font-size: 0.75rem;
      }
      .search {
        position: relative;
      }
      .search rb-icon {
        position: absolute;
        left: 10px;
        top: 10px;
        color: var(--secondary-text-color);
      }
      .search input {
        padding-left: 40px;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 12px;
      }
      a.tile {
        display: flex;
        flex-direction: column;
        color: inherit;
        text-decoration: none;
        background: var(--card-background-color);
        border-radius: var(--ha-card-border-radius, 12px);
        box-shadow: var(--ha-card-box-shadow, 0 1px 3px rgba(0, 0, 0, 0.2));
        overflow: hidden;
        min-height: 44px;
      }
      .thumb {
        aspect-ratio: 4 / 3;
        background: var(--secondary-background-color, rgba(127, 127, 127, 0.15));
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--secondary-text-color);
        --rb-icon-size: 48px;
      }
      .thumb.ph {
        background: color-mix(in srgb, var(--ph-color) 22%, var(--card-background-color, #fff));
        color: var(--ph-color);
        flex-direction: column;
        gap: 6px;
      }
      .thumb.ph span {
        font-size: 0.8rem;
        opacity: 0.85;
      }
      .thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .body {
        padding: 10px 12px 12px;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .title {
        font-weight: 500;
        line-height: 1.3;
      }
      .meta {
        font-size: 0.85rem;
        --rb-icon-size: 16px;
        --rb-star-size: 16px;
      }
      .drafts {
        margin-bottom: 16px;
      }
      .drafts .row button {
        max-width: 100%;
      }
      .more {
        display: flex;
        justify-content: center;
        margin: 16px 0;
      }
    `,
  ];

  override render() {
    const { t } = this.ctx;
    const extra = extraFilterCount(lastFilter);
    return html`
      <div class="layout">
        <aside class="card ${this._showTree ? "" : "closed"}">
          <rb-category-tree
            .ctx=${this.ctx}
            .tree=${this._tree}
            .selected=${lastFilter.category}
            @select=${(e: CustomEvent<string>) => {
              this.setFilter("category", e.detail);
              if (window.matchMedia?.("(max-width: 900px)").matches) this._showTree = false;
            }}
            @changed=${() => {
              void this.loadMeta();
              void this.load(true);
            }}
          ></rb-category-tree>
        </aside>
        <section>
          <div class="filters">
            <button class="tree-toggle" aria-pressed=${this._showTree} @click=${() => (this._showTree = !this._showTree)}>
              <rb-icon .path=${mdiFileTreeOutline}></rb-icon>${t("list.category")}
            </button>
            <div class="search">
              <rb-icon .path=${mdiMagnify}></rb-icon>
              <input
                type="search"
                .value=${lastFilter.query}
                placeholder=${t("list.search")}
                aria-label=${t("list.search")}
                @input=${(e: Event) => this.setFilter("query", (e.target as HTMLInputElement).value, true)}
              />
            </div>
            <select
              aria-label=${t("list.sort")}
              @change=${(e: Event) => this.setFilter("sort", (e.target as HTMLSelectElement).value)}
            >
              ${(["name", "rating", "last_cooked", "least_recently_cooked", "new"] as const).map(
                (s) => html`<option value=${s} ?selected=${lastFilter.sort === s}>${t(`sort.${s}`)}</option>`,
              )}
            </select>
            <button aria-pressed=${this._showFilters} @click=${() => (this._showFilters = !this._showFilters)}>
              <rb-icon .path=${mdiFilterVariant}></rb-icon>${t("list.filters")}
              ${extra ? html`<span class="badge">${extra}</span>` : nothing}
            </button>
          </div>
          ${this._showFilters ? this.renderMoreFilters() : nothing} ${this.renderCrumbs()}
          ${this._error ? html`<p class="error">${this._error}</p>` : nothing} ${this.renderDrafts()}
          <p class="muted">${t("list.count", { n: this._total })}</p>
          ${!this._loading && !this._items.length ? html`<p class="muted">${t("list.empty")}</p>` : nothing}
          <div class="grid">${this._items.map((r) => this.renderTile(r))}</div>
          ${this._items.length < this._total
            ? html`<div class="more">
                <button ?disabled=${this._loading} @click=${() => this.load(false)}>${t("common.load_more")}</button>
              </div>`
            : nothing}
          ${this._loading ? html`<p class="muted">${t("common.loading")}</p>` : nothing}
        </section>
      </div>
    `;
  }

  private renderMoreFilters() {
    const { t } = this.ctx;
    return html`<div class="more-filters">
      <select aria-label=${t("list.tag")} @change=${(e: Event) => this.setFilter("tag", (e.target as HTMLSelectElement).value)}>
        <option value="" ?selected=${!lastFilter.tag}>${t("list.all_tags")}</option>
        ${this._tags.map(
          (tag) => html`<option value=${tag.name} ?selected=${lastFilter.tag === tag.name}>${tag.name}</option>`,
        )}
      </select>
      <select
        aria-label=${t("list.min_stars")}
        @change=${(e: Event) => this.setFilter("minStars", (e.target as HTMLSelectElement).value)}
      >
        <option value="" ?selected=${!lastFilter.minStars}>${t("list.any_stars")}</option>
        ${["3", "4", "4.5"].map(
          (v) =>
            html`<option value=${v} ?selected=${lastFilter.minStars === v}>
              ${t("list.min_stars_value", { n: v.replace(".", this.ctx.language === "de" ? "," : ".") })}
            </option>`,
        )}
      </select>
      <select
        aria-label=${t("list.cooked_filter")}
        @change=${(e: Event) => this.setFilter("cooked", (e.target as HTMLSelectElement).value)}
      >
        <option value="" ?selected=${!lastFilter.cooked}>${t("list.cooked_any")}</option>
        <option value="never" ?selected=${lastFilter.cooked === "never"}>${t("list.never_cooked")}</option>
        ${["30", "90", "180", "365"].map(
          (d) =>
            html`<option value=${d} ?selected=${lastFilter.cooked === d}>${t("list.not_cooked_days", { n: d })}</option>`,
        )}
      </select>
    </div>`;
  }

  /** Breadcrumbs der gewählten Kategorie und „Unterkategorien einbeziehen“. */
  private renderCrumbs() {
    const { t } = this.ctx;
    const cat = lastFilter.category;
    if (!cat || cat === "none") {
      return cat === "none"
        ? html`<nav class="crumbs">
            <a href="#" @click=${(e: Event) => this.crumb(e, "")}>${t("list.all_categories")}</a>
            <span class="sep">›</span><span>${t("list.uncategorized")}</span>
          </nav>`
        : nothing;
    }
    const path = this._tree ? pathTo(this._tree.categories, Number(cat)) : [];
    const current = path[path.length - 1];
    return html`<nav class="crumbs" aria-label=${t("list.breadcrumbs")}>
      <a href="#" @click=${(e: Event) => this.crumb(e, "")}>${t("list.all_categories")}</a>
      ${path.map((c, i) =>
        i === path.length - 1
          ? html`<span class="sep">›</span><strong>${c.name}</strong>`
          : html`<span class="sep">›</span><a href="#" @click=${(e: Event) => this.crumb(e, String(c.id))}>${c.name}</a>`,
      )}
      ${current?.children.length
        ? html`<label>
            <input
              type="checkbox"
              .checked=${lastFilter.includeSub}
              @change=${(e: Event) => this.setFilter("includeSub", (e.target as HTMLInputElement).checked)}
            />
            ${t("list.include_sub")}
          </label>`
        : nothing}
    </nav>`;
  }

  private crumb(e: Event, value: string) {
    e.preventDefault();
    this.setFilter("category", value);
  }

  /** Offene Entwürfe: z. B. hochgeladene, noch nicht ausgewertete Fotos. */
  private renderDrafts() {
    const { t } = this.ctx;
    if (!this._drafts.length) return nothing;
    return html`<div class="card drafts">
      <h2>${t("drafts.open_title", { n: this._drafts.length })}</h2>
      <div class="row">
        ${this._drafts.slice(0, 4).map(
          (d) =>
            html`<button @click=${() => this.ctx.go({ view: "draft", draftId: d.id })}>
              ${d.title || t("drafts.untitled")}${d.status === "pending" ? ` · ${t("drafts.pending_short")}` : ""}
            </button>`,
        )}
        <button class="primary" @click=${() => this.ctx.go({ view: "drafts" })}>${t("drafts.show_all")}</button>
      </div>
    </div>`;
  }

  /** Kein Bild: Platzhalter mit Icon und Farbe der Hauptkategorie. */
  private renderPlaceholder(r: RecipeSummary) {
    const root = placeholderRoot(r.category_ids, this._roots);
    return html`<div class="thumb ph" style=${`--ph-color:${categoryColor(root)}`}>
      ${root?.icon
        ? html`<rb-cat-icon .icon=${root.icon}></rb-cat-icon>`
        : html`<rb-icon .path=${mdiSilverwareForkKnife}></rb-icon>`}
      ${root ? html`<span>${root.name}</span>` : nothing}
    </div>`;
  }

  private renderTile(r: RecipeSummary) {
    const { t } = this.ctx;
    const time = formatMinutes(t, r.total_time);
    return html`<a
      class="tile"
      href=${`${this.ctx.prefix}/rezept/${r.recipe_id}`}
      @click=${(e: MouseEvent) => {
        if (e.ctrlKey || e.metaKey || e.button !== 0) return;
        e.preventDefault();
        this.ctx.go({ view: "recipe", recipeId: r.recipe_id });
      }}
    >
      ${r.image_url
        ? html`<div class="thumb"><img src=${r.image_url} alt="" loading="lazy" /></div>`
        : this.renderPlaceholder(r)}
      <div class="body">
        <span class="title">${r.title}</span>
        <span class="meta row muted">
          ${r.avg_stars !== null ? html`<rb-stars .value=${r.avg_stars}></rb-stars>` : nothing}
          ${time ? html`<span class="row"><rb-icon .path=${mdiClockOutline}></rb-icon>${time}</span>` : nothing}
          ${r.cooked_count ? html`<span>${t("list.cooked", { n: r.cooked_count })}</span>` : nothing}
        </span>
      </div>
    </a>`;
  }
}

if (!customElements.get("rb-recipe-list")) customElements.define("rb-recipe-list", RbRecipeList);
