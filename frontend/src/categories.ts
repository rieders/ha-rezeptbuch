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

export interface MoveTarget {
  parentId: number | null;
  /** Position unter den Geschwistern ohne die verschobene Kategorie */
  position: number;
}

function siblings(nodes: Category[], parentId: number | null): Category[] {
  if (parentId === null) return nodes;
  return nodeMap(nodes).get(parentId)?.children ?? [];
}

/** Ziel beim Ablegen per Drag & Drop: vor/nach `targetId` oder hinein. null = nicht erlaubt. */
export function dropTarget(
  nodes: Category[],
  dragId: number,
  targetId: number | null,
  mode: "before" | "after" | "inside",
): MoveTarget | null {
  if (dragId === targetId) return null;
  if (targetId === null) {
    // auf die oberste Ebene ans Ende
    return { parentId: null, position: nodes.filter((c) => c.id !== dragId).length };
  }
  const target = nodeMap(nodes).get(targetId);
  if (!target) return null;
  if (mode === "inside") {
    if (!canMove(nodes, dragId, targetId)) return null;
    return { parentId: targetId, position: target.children.filter((c) => c.id !== dragId).length };
  }
  const parentId = target.parent_id;
  if (!canMove(nodes, dragId, parentId)) return null;
  const list = siblings(nodes, parentId).filter((c) => c.id !== dragId);
  const idx = list.findIndex((c) => c.id === targetId);
  return { parentId, position: mode === "before" ? idx : idx + 1 };
}

/** Innerhalb der Geschwister nach oben (-1) oder unten (+1) – Touch-/Tastatur-Ersatz für Drag & Drop. */
export function shiftTarget(nodes: Category[], id: number, delta: -1 | 1): MoveTarget | null {
  const node = nodeMap(nodes).get(id);
  if (!node) return null;
  const list = siblings(nodes, node.parent_id);
  const next = list.findIndex((c) => c.id === id) + delta;
  if (next < 0 || next >= list.length) return null;
  return { parentId: node.parent_id, position: next };
}

/** Mögliche neue Elternkategorien (Zyklen ausgeschlossen); null = oberste Ebene. */
export function moveParents(nodes: Category[], id: number): (Category | null)[] {
  const out: (Category | null)[] = [null];
  for (const node of nodeMap(nodes).values()) if (canMove(nodes, id, node.id)) out.push(node);
  return out;
}
