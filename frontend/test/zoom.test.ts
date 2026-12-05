import { describe, expect, it } from "vitest";
import { IDENTITY, MAX_SCALE, panBy, zoomAt } from "../src/zoom";

describe("Zoom der Bildansicht", () => {
  it("zoomt um den Fingerpunkt und begrenzt", () => {
    const z = zoomAt(IDENTITY, 2, 100, 0, 400, 300);
    expect(z.scale).toBe(2);
    expect(z.x).toBe(-100); // Punkt 100 px rechts der Mitte bleibt an Ort und Stelle
    expect(zoomAt(z, 100, 0, 0, 400, 300).scale).toBe(MAX_SCALE);
    expect(zoomAt(z, 0.1, 0, 0, 400, 300)).toEqual(IDENTITY);
  });

  it("verschiebt nur gezoomt und nicht über den Rand", () => {
    expect(panBy(IDENTITY, 50, 50, 400, 300)).toEqual(IDENTITY);
    const z = panBy({ scale: 2, x: 0, y: 0 }, 1000, -1000, 400, 300);
    expect(z).toEqual({ scale: 2, x: 200, y: -150 });
  });
});
