// Zoom/Verschieben für die Vollbild-Bildansicht (reine Rechenlogik, testbar).
export interface ZoomState {
  scale: number;
  x: number;
  y: number;
}

export const MIN_SCALE = 1;
export const MAX_SCALE = 6;
export const IDENTITY: ZoomState = { scale: 1, x: 0, y: 0 };

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Verschiebung so begrenzen, dass das Bild den Rahmen nicht verlässt. */
export function clampPan(s: ZoomState, width: number, height: number): ZoomState {
  const maxX = ((s.scale - 1) * width) / 2;
  const maxY = ((s.scale - 1) * height) / 2;
  return { scale: s.scale, x: clamp(s.x, -maxX, maxX), y: clamp(s.y, -maxY, maxY) };
}

/** Um einen Punkt (relativ zur Mitte des Rahmens) zoomen – der Punkt bleibt unter dem Finger. */
export function zoomAt(s: ZoomState, factor: number, px: number, py: number, width: number, height: number): ZoomState {
  const scale = clamp(s.scale * factor, MIN_SCALE, MAX_SCALE);
  const f = scale / s.scale;
  const next = { scale, x: px - (px - s.x) * f, y: py - (py - s.y) * f };
  return scale === 1 ? IDENTITY : clampPan(next, width, height);
}

export function panBy(s: ZoomState, dx: number, dy: number, width: number, height: number): ZoomState {
  if (s.scale <= 1) return IDENTITY;
  return clampPan({ scale: s.scale, x: s.x + dx, y: s.y + dy }, width, height);
}
