// Rechnen mit Bildausschnitten (links, oben, rechts, unten als Anteile 0–1 des Bildes).
// ratio = gewünschtes Seitenverhältnis in Pixeln (Breite/Höhe), null = frei;
// imgAspect = Breite/Höhe des Bildes in Pixeln.
import type { Box } from "./types";

export type Corner = "nw" | "ne" | "sw" | "se";
export const MIN_SIZE = 0.05;
export const COVER_RATIO = 4 / 3; // wie die Kacheln in der Rezeptliste

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const round = (v: number) => Math.round(v * 10000) / 10000;
const tidy = (b: Box): Box => b.map(round) as Box;

/** Höhe (als Anteil) pro Breite (als Anteil) für ein Seitenverhältnis. */
function heightPerWidth(ratio: number, imgAspect: number): number {
  return imgAspect / ratio;
}

/** Größtmöglicher zentrierter Ausschnitt (90 %) im gewünschten Verhältnis. */
export function initialBox(imgAspect: number, ratio: number | null): Box {
  if (!ratio) return [0.05, 0.05, 0.95, 0.95];
  const k = heightPerWidth(ratio, imgAspect);
  let w = 0.9;
  let h = w * k;
  if (h > 0.9) {
    h = 0.9;
    w = h / k;
  }
  return tidy([(1 - w) / 2, (1 - h) / 2, (1 + w) / 2, (1 + h) / 2]);
}

/** Ausschnitt verschieben, ohne das Bild zu verlassen. */
export function moveBox(b: Box, dx: number, dy: number): Box {
  const w = b[2] - b[0];
  const h = b[3] - b[1];
  const l = clamp(b[0] + dx, 0, 1 - w);
  const t = clamp(b[1] + dy, 0, 1 - h);
  return tidy([l, t, l + w, t + h]);
}

/** An einer Ecke ziehen; die gegenüberliegende Ecke bleibt stehen. */
export function resizeBox(b: Box, corner: Corner, dx: number, dy: number, ratio: number | null, imgAspect: number): Box {
  const sx = corner.includes("e") ? 1 : -1;
  const sy = corner.includes("s") ? 1 : -1;
  const ax = sx > 0 ? b[0] : b[2];
  const ay = sy > 0 ? b[1] : b[3];
  const px = (sx > 0 ? b[2] : b[0]) + dx;
  const py = (sy > 0 ? b[3] : b[1]) + dy;
  const maxW = sx > 0 ? 1 - ax : ax;
  const maxH = sy > 0 ? 1 - ay : ay;
  let w = clamp(sx * (px - ax), MIN_SIZE, maxW);
  let h: number;
  if (ratio) {
    const k = heightPerWidth(ratio, imgAspect);
    h = w * k;
    if (h > maxH) {
      h = maxH;
      w = h / k;
    }
    if (h < MIN_SIZE) {
      h = Math.min(MIN_SIZE, maxH);
      w = Math.min(h / k, maxW);
    }
  } else {
    h = clamp(sy * (py - ay), MIN_SIZE, maxH);
  }
  const l = sx > 0 ? ax : ax - w;
  const t = sy > 0 ? ay : ay - h;
  return tidy([l, t, l + w, t + h]);
}

/** Beim Umschalten auf ein festes Verhältnis: Mitte und Breite möglichst behalten. */
export function fitRatio(b: Box, ratio: number | null, imgAspect: number): Box {
  if (!ratio) return b;
  const k = heightPerWidth(ratio, imgAspect);
  let w = b[2] - b[0];
  let h = w * k;
  if (h > 1) {
    h = 1;
    w = h / k;
  }
  if (w > 1) {
    w = 1;
    h = w * k;
  }
  const cx = (b[0] + b[2]) / 2;
  const cy = (b[1] + b[3]) / 2;
  const l = clamp(cx - w / 2, 0, 1 - w);
  const t = clamp(cy - h / 2, 0, 1 - h);
  return tidy([l, t, l + w, t + h]);
}

/** Ist der Ausschnitt praktisch das ganze Bild? Dann muss nicht zugeschnitten werden. */
export function isFullImage(b: Box): boolean {
  return b[0] <= 0.005 && b[1] <= 0.005 && b[2] >= 0.995 && b[3] >= 0.995;
}
