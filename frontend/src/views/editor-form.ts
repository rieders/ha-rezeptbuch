// Formularzustand des Rezept-Editors (rein, testbar).
import type { VersionInput } from "../api";
import { splitLines, splitTags } from "../format";
import type { Recipe } from "../types";

export interface EditorStep {
  text: string;
  /** Minuten als Text; leer = automatisch erkennen, 0 = kein Timer */
  timer: string;
  /** Abschnitt (z. B. „Teig“), wird unverändert übernommen */
  group?: string | null;
}

export interface EditorForm {
  title: string;
  description: string;
  servings: string;
  servings_unit: string;
  prep_time: string;
  cook_time: string;
  total_time: string;
  ingredients: string;
  steps: EditorStep[];
  category_ids: number[];
  tags: string;
  label: string;
  change_note: string;
}

const str = (v: number | null | undefined) => (v ? String(v) : "");
export const num = (v: string): number | null => {
  const n = Number(v.trim().replace(",", "."));
  return v.trim() && Number.isFinite(n) ? n : null;
};

export function minutesToSeconds(text: string): number | null {
  const n = num(text);
  return n === null || n < 0 ? null : Math.round(n * 60);
}

export function secondsToMinutes(seconds: number | null): string {
  if (!seconds) return "";
  const m = seconds / 60;
  return Number.isInteger(m) ? String(m) : m.toFixed(1).replace(/\.0$/, "");
}

export function formFromRecipe(r: Recipe): EditorForm {
  const v = r.version.data;
  return {
    title: r.title,
    description: r.description ?? "",
    servings: str(r.version.original_servings ?? v.servings),
    servings_unit: v.servings_unit ?? "",
    prep_time: str(v.prep_time),
    cook_time: str(v.cook_time),
    total_time: str(v.total_time),
    ingredients: r.edit.ingredient_lines.join("\n"),
    steps: r.edit.steps.map((s) => ({ text: s.text, timer: secondsToMinutes(s.timer_seconds), group: s.group })),
    category_ids: r.categories.map((c) => c.id),
    tags: r.tags.join(", "),
    label: "",
    change_note: "",
  };
}

/** Haben sich versionierte Inhalte geändert (Zutaten, Schritte, Portionen, Zeiten)? */
export function versionChanged(a: EditorForm, b: EditorForm): boolean {
  const key = (f: EditorForm) =>
    JSON.stringify([
      num(f.servings),
      f.servings_unit.trim(),
      num(f.prep_time),
      num(f.cook_time),
      num(f.total_time),
      splitLines(f.ingredients),
      f.steps.filter((s) => s.text.trim()).map((s) => [s.text.trim(), minutesToSeconds(s.timer)]),
    ]);
  return key(a) !== key(b) || !!b.label.trim() || !!b.change_note.trim();
}

/** Nicht versionierte Änderungen (Titel, Beschreibung, Kategorien, Tags). */
export function metaChanges(
  a: EditorForm,
  b: EditorForm,
): { title?: string; description?: string; category_ids?: number[]; tags?: string[] } {
  const out: { title?: string; description?: string; category_ids?: number[]; tags?: string[] } = {};
  if (a.title.trim() !== b.title.trim()) out.title = b.title.trim();
  if (a.description.trim() !== b.description.trim()) out.description = b.description.trim();
  if ([...a.category_ids].sort().join() !== [...b.category_ids].sort().join()) out.category_ids = b.category_ids;
  if (splitTags(a.tags).join("\n") !== splitTags(b.tags).join("\n")) out.tags = splitTags(b.tags);
  return out;
}

export function versionInput(f: EditorForm, cookLogId?: number | null): VersionInput {
  const int = (v: string) => {
    const n = num(v);
    return n === null ? null : Math.round(n);
  };
  return {
    label: f.label.trim() || null,
    change_note: f.change_note.trim() || null,
    servings: num(f.servings),
    servings_unit: f.servings_unit.trim() || null,
    prep_time: int(f.prep_time),
    cook_time: int(f.cook_time),
    total_time: int(f.total_time),
    ingredient_lines: splitLines(f.ingredients),
    steps: f.steps
      .filter((s) => s.text.trim())
      .map((s) => ({ text: s.text.trim(), timer_seconds: minutesToSeconds(s.timer), group: s.group ?? null })),
    ...(cookLogId ? { cook_log_id: cookLogId } : {}),
  };
}
