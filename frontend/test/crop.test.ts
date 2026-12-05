import { describe, expect, it } from "vitest";
import { COVER_RATIO, fitRatio, initialBox, isFullImage, moveBox, resizeBox } from "../src/crop";
import type { Box } from "../src/types";

const pxAspect = (b: Box, imgAspect: number) => ((b[2] - b[0]) * imgAspect) / (b[3] - b[1]);

describe("Bildausschnitt", () => {
  it("startet zentriert im 4:3-Format", () => {
    const portrait = 3 / 4; // Kochbuchseite hochkant
    const b = initialBox(portrait, COVER_RATIO);
    expect(pxAspect(b, portrait)).toBeCloseTo(COVER_RATIO, 2);
    expect(b[0] + b[2]).toBeCloseTo(1, 3);
    expect(b[1] + b[3]).toBeCloseTo(1, 3);
    expect(initialBox(1, null)).toEqual([0.05, 0.05, 0.95, 0.95]);
  });

  it("verschiebt nur innerhalb des Bildes", () => {
    expect(moveBox([0.1, 0.1, 0.5, 0.5], 0.9, -0.5)).toEqual([0.6, 0, 1, 0.4]);
  });

  it("zieht frei an einer Ecke, Gegenecke bleibt", () => {
    expect(resizeBox([0.2, 0.2, 0.6, 0.6], "se", 0.1, -0.1, null, 1)).toEqual([0.2, 0.2, 0.7, 0.5]);
    expect(resizeBox([0.2, 0.2, 0.6, 0.6], "nw", -0.5, 0, null, 1)).toEqual([0, 0.2, 0.6, 0.6]);
  });

  it("hält das Seitenverhältnis und die Mindestgröße", () => {
    const b = resizeBox([0.1, 0.1, 0.5, 0.4], "se", 0.3, 0, COVER_RATIO, 1);
    expect(pxAspect(b, 1)).toBeCloseTo(COVER_RATIO, 2);
    expect(b[3]).toBeLessThanOrEqual(1);
    const tiny = resizeBox([0.1, 0.1, 0.5, 0.5], "se", -1, -1, null, 1);
    expect(tiny[2] - tiny[0]).toBeCloseTo(0.05, 3);
    const edge = resizeBox([0.1, 0.5, 0.5, 0.8], "se", 0.5, 0, COVER_RATIO, 1);
    expect(edge[3]).toBeLessThanOrEqual(1);
    expect(pxAspect(edge, 1)).toBeCloseTo(COVER_RATIO, 2);
  });

  it("passt beim Umschalten auf 4:3 an", () => {
    const b = fitRatio([0, 0, 1, 1], COVER_RATIO, 1);
    expect(pxAspect(b, 1)).toBeCloseTo(COVER_RATIO, 2);
    expect(b[1]).toBeGreaterThanOrEqual(0);
    expect(isFullImage([0, 0, 1, 1])).toBe(true);
    expect(isFullImage(b)).toBe(false);
  });
});
