// Hilfen rund um den Kategoriebaum (rein, testbar).
import type { Category } from "./types";

/** Kategorie-ID → Hauptkategorie (Wurzel des Baums). */
export function rootMap(nodes: Category[]): Map<number, Category> {
  const map = new Map<number, Category>();
  const walk = (node: Category, root: Category) => {
    map.set(node.id, root);
    node.children.forEach((c) => walk(c, root));
  };
  nodes.forEach((n) => walk(n, n));
  return map;
}

/** Kategorie-ID → Knoten. */
export function nodeMap(nodes: Category[]): Map<number, Category> {
  const map = new Map<number, Category>();
  const walk = (node: Category) => {
    map.set(node.id, node);
    node.children.forEach(walk);
  };
  nodes.forEach(walk);
  return map;
}

/** Pfad von der Wurzel bis zur Kategorie (für Breadcrumbs), leer wenn unbekannt. */
export function pathTo(nodes: Category[], id: number): Category[] {
  for (const node of nodes) {
    if (node.id === id) return [node];
    const sub = pathTo(node.children, id);
    if (sub.length) return [node, ...sub];
  }
  return [];
}

/** Darf `id` unter `newParent` gehängt werden? (nicht unter sich selbst oder eigene Unterkategorien) */
export function canMove(nodes: Category[], id: number, newParent: number | null): boolean {
  if (newParent === null) return true;
  if (newParent === id) return false;
  const node = nodeMap(nodes).get(id);
  if (!node) return false;
  const inside = (n: Category): boolean => n.children.some((c) => c.id === newParent || inside(c));
  return !inside(node);
}

/** Hauptkategorie, unter der ein Rezept als Platzhalter dargestellt wird (erste bekannte Kategorie). */
export function placeholderRoot(categoryIds: number[], roots: Map<number, Category>): Category | null {
  for (const id of categoryIds) {
    const root = roots.get(id);
    if (root) return root;
  }
  return null;
}

const FALLBACK_COLORS = ["#e65100", "#8d6e63", "#1e88e5", "#43a047", "#8e24aa", "#00897b", "#c0ca33", "#f4511e"];

/** Farbe einer Hauptkategorie (eigene Farbe oder feste Ersatzfarbe nach ID). */
export function categoryColor(category: Category | null): string {
  if (!category) return "var(--secondary-text-color)";
  if (category.color && /^#[0-9a-f]{3,8}$/i.test(category.color)) return category.color;
  return FALLBACK_COLORS[category.id % FALLBACK_COLORS.length];
}
