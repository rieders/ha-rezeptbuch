// Filter der Rezeptliste – bleiben beim Wechsel zwischen Ansichten erhalten.
export interface ListFilter {
  query: string;
  /** "" = alle, "none" = ohne Kategorie, sonst Kategorie-ID */
  category: string;
  includeSub: boolean;
  tag: string;
  sort: string;
  minStars: string;
  /** "" | "never" | Tage seit dem letzten Kochen */
  cooked: string;
}

export const listFilter: ListFilter = {
  query: "",
  category: "",
  includeSub: true,
  tag: "",
  sort: "name",
  minStars: "",
  cooked: "",
};

/** Parameter für recipes/list aus dem Filter. */
export function listQuery(f: ListFilter) {
  const cat = f.category;
  const days = Number(f.cooked);
  return {
    query: f.query || undefined,
    category_id: cat && cat !== "none" ? Number(cat) : undefined,
    include_subcategories: f.includeSub,
    uncategorized: cat === "none",
    tags: f.tag ? [f.tag] : [],
    min_stars: f.minStars ? Number(f.minStars) : undefined,
    never_cooked: f.cooked === "never",
    not_cooked_days: Number.isInteger(days) && days > 0 ? days : undefined,
    sort: f.query && f.sort === "name" ? "relevance" : f.sort,
  };
}

/** Anzahl aktiver Zusatzfilter (für die Anzeige am Filter-Knopf). */
export function extraFilterCount(f: ListFilter): number {
  return [f.tag, f.minStars, f.cooked].filter(Boolean).length + (f.includeSub ? 0 : 1);
}
