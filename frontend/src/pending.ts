// Unvollendeter Import: Android beendet die Companion-App (WebView) manchmal, während die
// Kamera-App offen ist. Die Fotos liegen dann schon als Entwurf auf dem Server – hier merken
// wir uns, welcher Entwurf offen war und wo im Panel, um beim nächsten Öffnen
// „Unvollendeter Import – fortsetzen?“ anzubieten. localStorage kann fehlen oder gesperrt
// sein (privater Modus, WebView-Einstellungen) → alles in try/catch, Fehler werden ignoriert.

export const PENDING_KEY = "rezeptbuch.pending_import";
export const MAX_AGE_MS = 14 * 24 * 3600 * 1000; // wie das Aufräumen alter Entwürfe

export interface PendingImport {
  draftId: number;
  /** Route im Panel, z. B. "/import" oder "/entwurf/12" */
  path: string;
  savedAt: number;
}

type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

function store(): StorageLike | null {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

export function savePending(draftId: number, path: string, storage = store(), now = Date.now()): void {
  try {
    storage?.setItem(PENDING_KEY, JSON.stringify({ draftId, path, savedAt: now } satisfies PendingImport));
  } catch {
    /* Speicher voll oder gesperrt */
  }
}

export function loadPending(storage = store(), now = Date.now()): PendingImport | null {
  try {
    const raw = storage?.getItem(PENDING_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<PendingImport>;
    if (
      typeof value.draftId !== "number" ||
      !Number.isInteger(value.draftId) ||
      value.draftId <= 0 ||
      typeof value.path !== "string" ||
      !value.path.startsWith("/") ||
      typeof value.savedAt !== "number" ||
      now - value.savedAt > MAX_AGE_MS
    ) {
      storage?.removeItem(PENDING_KEY);
      return null;
    }
    return { draftId: value.draftId, path: value.path, savedAt: value.savedAt };
  } catch {
    return null;
  }
}

/** Vergessen – nur, wenn es (noch) um diesen Entwurf geht (ohne ID: immer). */
export function clearPending(draftId?: number, storage = store()): void {
  try {
    if (draftId !== undefined && loadPending(storage)?.draftId !== draftId) return;
    storage?.removeItem(PENDING_KEY);
  } catch {
    /* egal */
  }
}
