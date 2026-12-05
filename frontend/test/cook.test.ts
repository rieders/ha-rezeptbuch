import { describe, expect, it } from "vitest";
import { ScreenWake, stepIndex, swipeDirection } from "../src/cook";

describe("Kochmodus", () => {
  it("blättert innerhalb der Schritte und auf die Abschlussseite", () => {
    expect(stepIndex(0, -1, 4)).toBe(0);
    expect(stepIndex(3, 1, 4)).toBe(4); // „Fertig“
    expect(stepIndex(4, 1, 4)).toBe(4);
  });

  it("erkennt Wischen nur waagerecht", () => {
    expect(swipeDirection(-80, 10)).toBe(-1);
    expect(swipeDirection(90, -20)).toBe(1);
    expect(swipeDirection(-80, 70)).toBe(0); // eher Scrollen
    expect(swipeDirection(-20, 0)).toBe(0);
  });

  it("hält den Bildschirm wach und fordert nach dem Zurückkehren neu an", async () => {
    const sentinels: { released: boolean; release(): Promise<void>; addEventListener(): void }[] = [];
    const wl = {
      request: async () => {
        const s = { released: false, release: async () => void (s.released = true), addEventListener: () => {} };
        sentinels.push(s);
        return s;
      },
    };
    const states: string[] = [];
    const wake = new ScreenWake(wl, (s) => states.push(s));
    expect(await wake.enable()).toBe("active");
    sentinels[0].released = true; // Tab im Hintergrund
    await wake.resume(true);
    expect(sentinels).toHaveLength(2);
    await wake.disable();
    expect(sentinels[1].released).toBe(true);
    await wake.resume(true);
    expect(sentinels).toHaveLength(2);
    expect(states.at(-1)).toBe("off");
  });

  it("meldet fehlende Unterstützung bzw. Ablehnung", async () => {
    expect(await new ScreenWake(undefined).enable()).toBe("unsupported");
    const denied = new ScreenWake({ request: () => Promise.reject(new Error("NotAllowed")) });
    expect(await denied.enable()).toBe("denied");
  });
});
