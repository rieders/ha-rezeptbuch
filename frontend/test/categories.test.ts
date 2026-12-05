import { describe, expect, it } from "vitest";
import { canMove, categoryColor, pathTo, placeholderRoot, rootMap } from "../src/categories";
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

const tree = [
  cat(1, "Backen", [cat(2, "Kuchen", [cat(3, "Obstkuchen")]), cat(4, "Brot")], "#8d6e63"),
  cat(5, "Kochen", [cat(6, "Suppen")]),
];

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
});
