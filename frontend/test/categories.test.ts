import { describe, expect, it } from "vitest";
import {
  canMove,
  categoryColor,
  dropTarget,
  moveParents,
  pathTo,
  placeholderRoot,
  rootMap,
  shiftTarget,
} from "../src/categories";
import { extraFilterCount, listFilter, listQuery } from "../src/list-filter";
import type { Category } from "../src/types";

const cat = (id: number, name: string, children: Category[] = [], color: string | null = null): Category => ({
  id,
  parent_id: null,
  name,
  icon: null,
  color,
  count: 0,
  count_total: 0,
  children,
});

const withParents = (nodes: Category[], parent: number | null = null): Category[] =>
  nodes.map((n) => ({ ...n, parent_id: parent, children: withParents(n.children, n.id) }));

const tree = withParents([
  cat(1, "Backen", [cat(2, "Kuchen", [cat(3, "Obstkuchen")]), cat(4, "Brot")], "#8d6e63"),
  cat(5, "Kochen", [cat(6, "Suppen")]),
]);

describe("Kategoriebaum", () => {
  it("findet Pfad für Breadcrumbs", () => {
    expect(pathTo(tree, 3).map((c) => c.name)).toEqual(["Backen", "Kuchen", "Obstkuchen"]);
    expect(pathTo(tree, 99)).toEqual([]);
  });

  it("verhindert Zyklen beim Verschieben", () => {
    expect(canMove(tree, 2, 3)).toBe(false); // unter eigene Unterkategorie
    expect(canMove(tree, 2, 2)).toBe(false);
    expect(canMove(tree, 2, 5)).toBe(true);
    expect(canMove(tree, 3, null)).toBe(true);
    expect(canMove(tree, 1, 6)).toBe(true);
  });

  it("liefert Platzhalter je Hauptkategorie", () => {
    const roots = rootMap(tree);
    expect(placeholderRoot([99, 3], roots)?.name).toBe("Backen");
    expect(placeholderRoot([], roots)).toBeNull();
    expect(categoryColor(roots.get(3)!)).toBe("#8d6e63");
    expect(categoryColor(roots.get(6)!)).toMatch(/^#/);
    expect(categoryColor({ ...tree[0], color: "red;background:url(x)" })).toMatch(/^#[0-9a-f]{6}$/);
  });

  it("berechnet Ziele für Drag & Drop und Touch-Ersatz", () => {
    expect(dropTarget(tree, 4, 2, "before")).toEqual({ parentId: 1, position: 0 });
    expect(dropTarget(tree, 2, 4, "after")).toEqual({ parentId: 1, position: 1 });
    expect(dropTarget(tree, 6, 1, "inside")).toEqual({ parentId: 1, position: 2 });
    expect(dropTarget(tree, 2, 3, "inside")).toBeNull(); // Zyklus
    expect(dropTarget(tree, 1, 3, "before")).toBeNull(); // unter eigene Unterkategorie
    expect(dropTarget(tree, 3, null, "inside")).toEqual({ parentId: null, position: 2 });
    expect(shiftTarget(tree, 4, -1)).toEqual({ parentId: 1, position: 0 });
    expect(shiftTarget(tree, 1, -1)).toBeNull();
    expect(moveParents(tree, 2).map((c) => c?.id ?? null)).toEqual([null, 1, 4, 5, 6]);
  });
});

describe("Listenfilter", () => {
  it("baut die Abfrage", () => {
    const f = { ...listFilter, category: "3", includeSub: false, minStars: "4", cooked: "90", query: "zimt" };
    expect(listQuery(f)).toMatchObject({
      category_id: 3,
      include_subcategories: false,
      min_stars: 4,
      not_cooked_days: 90,
      never_cooked: false,
      sort: "relevance",
    });
    expect(listQuery({ ...listFilter, cooked: "never", category: "none" })).toMatchObject({
      never_cooked: true,
      not_cooked_days: undefined,
      uncategorized: true,
      category_id: undefined,
    });
    expect(extraFilterCount(f)).toBe(3);
  });
});
