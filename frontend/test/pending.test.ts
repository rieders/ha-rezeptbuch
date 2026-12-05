import { describe, expect, it } from "vitest";
import { MAX_AGE_MS, PENDING_KEY, clearPending, loadPending, savePending } from "../src/pending";

function memory() {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
    removeItem: (k: string) => void data.delete(k),
  };
}

describe("unvollendeter Import", () => {
  it("merkt sich Entwurf und Route", () => {
    const s = memory();
    savePending(12, "/import", s, 1000);
    expect(loadPending(s, 2000)).toEqual({ draftId: 12, path: "/import", savedAt: 1000 });
  });

  it("vergisst nur den passenden Entwurf", () => {
    const s = memory();
    savePending(12, "/entwurf/12", s);
    clearPending(99, s);
    expect(loadPending(s)?.draftId).toBe(12);
    clearPending(12, s);
    expect(loadPending(s)).toBeNull();
  });

  it("verwirft alte und kaputte Einträge", () => {
    const s = memory();
    savePending(5, "/import", s, 0);
    expect(loadPending(s, MAX_AGE_MS + 1)).toBeNull();
    expect(s.data.has(PENDING_KEY)).toBe(false);
    s.setItem(PENDING_KEY, "{kaputt");
    expect(loadPending(s)).toBeNull();
    s.setItem(PENDING_KEY, JSON.stringify({ draftId: "1", path: "/import", savedAt: Date.now() }));
    expect(loadPending(s)).toBeNull();
    s.setItem(PENDING_KEY, JSON.stringify({ draftId: 1, path: "https://evil", savedAt: Date.now() }));
    expect(loadPending(s)).toBeNull();
  });

  it("übersteht gesperrten Speicher", () => {
    const broken = {
      getItem: () => {
        throw new Error("SecurityError");
      },
      setItem: () => {
        throw new Error("QuotaExceeded");
      },
      removeItem: () => {
        throw new Error("SecurityError");
      },
    };
    expect(() => savePending(1, "/import", broken)).not.toThrow();
    expect(loadPending(broken)).toBeNull();
    expect(() => clearPending(undefined, broken)).not.toThrow();
    expect(loadPending(null)).toBeNull();
  });
});
