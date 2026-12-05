import { describe, expect, it } from "vitest";
import type { Recipe } from "../src/types";
import { formFromRecipe, metaChanges, minutesToSeconds, secondsToMinutes, versionChanged, versionInput } from "../src/views/editor-form";

const recipe = {
  title: "Brot",
  description: null,
  version: {
    original_servings: 4,
    data: { servings: 8, servings_unit: "Stück", prep_time: 10, cook_time: 30, total_time: 40, ingredients: [], steps: [] },
  },
  edit: {
    ingredient_lines: ["500 g Mehl", "1 TL Salz"],
    steps: [
      { text: "Kneten.", timer_seconds: null, group: null },
      { text: "45 Minuten gehen lassen.", timer_seconds: 2700, group: null },
    ],
  },
  categories: [{ id: 3, name: "Brot", path: ["Backen", "Brot"] }],
  tags: ["Sonntag"],
} as unknown as Recipe;

describe("Rezept-Editor", () => {
  it("füllt das Formular unskaliert", () => {
    const f = formFromRecipe(recipe);
    expect(f.servings).toBe("4");
    expect(f.ingredients).toBe("500 g Mehl\n1 TL Salz");
    expect(f.steps[1].timer).toBe("45");
  });

  it("erkennt versionierte und sonstige Änderungen getrennt", () => {
    const a = formFromRecipe(recipe);
    const b = { ...a, title: "Bauernbrot", tags: "Sonntag, Brot" };
    expect(versionChanged(a, b)).toBe(false);
    expect(metaChanges(a, b)).toEqual({ title: "Bauernbrot", tags: ["Sonntag", "Brot"] });
    const c = { ...a, ingredients: "450 g Mehl\n1 TL Salz" };
    expect(versionChanged(a, c)).toBe(true);
    expect(versionChanged(a, { ...a, change_note: "nur Notiz" })).toBe(true);
    expect(metaChanges(a, { ...a, category_ids: [3] })).toEqual({});
  });

  it("baut die neue Version mit Timern", () => {
    const f = { ...formFromRecipe(recipe), steps: [{ text: "Kneten.", timer: "" }, { text: "Ruhen.", timer: "0" }, { text: " ", timer: "5" }, { text: "Backen", timer: "1,5" }] };
    const v = versionInput(f, 7);
    expect(v.steps).toEqual([
      { text: "Kneten.", timer_seconds: null, group: null },
      { text: "Ruhen.", timer_seconds: 0, group: null },
      { text: "Backen", timer_seconds: 90, group: null },
    ]);
    expect(v.cook_log_id).toBe(7);
    expect(v.servings).toBe(4);
    expect(minutesToSeconds("x")).toBeNull();
    expect(secondsToMinutes(90)).toBe("1.5");
  });
});
