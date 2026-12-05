// Logik für den Kochmodus (rein bzw. mit austauschbarer Umgebung, testbar).

/** Nächster Schritt; -1 … steps (steps = „fertig“-Seite nach dem letzten Schritt). */
export function stepIndex(current: number, delta: number, count: number): number {
  return Math.min(count, Math.max(0, current + delta));
}

/** Horizontales Wischen: -1 = weiter (nach links gewischt), 1 = zurück, 0 = kein Wischen. */
export function swipeDirection(dx: number, dy: number, minDistance = 50): -1 | 0 | 1 {
  if (Math.abs(dx) < minDistance || Math.abs(dx) < Math.abs(dy) * 1.5) return 0;
  return dx < 0 ? -1 : 1;
}

interface WakeLockSentinelLike {
  released: boolean;
  release(): Promise<void>;
  addEventListener(type: "release", fn: () => void): void;
}
interface WakeLockLike {
  request(type: "screen"): Promise<WakeLockSentinelLike>;
}
export type WakeState = "active" | "unsupported" | "denied" | "off";

/** Bildschirm wach halten; nach dem Zurückkehren in den Tab erneut anfordern. */
export class ScreenWake {
  state: WakeState = "off";
  private sentinel: WakeLockSentinelLike | null = null;
  private wanted = false;

  constructor(
    private readonly wakeLock: WakeLockLike | undefined,
    private readonly onChange: (state: WakeState) => void = () => {},
  ) {}

  async enable(): Promise<WakeState> {
    this.wanted = true;
    if (!this.wakeLock) return this.set("unsupported");
    try {
      this.sentinel = await this.wakeLock.request("screen");
      this.sentinel.addEventListener("release", () => {
        if (this.state === "active") this.set("off");
      });
      return this.set("active");
    } catch {
      return this.set("denied");
    }
  }

  /** Bei visibilitychange aufrufen: Browser geben den Wake Lock im Hintergrund frei. */
  async resume(visible: boolean): Promise<void> {
    if (visible && this.wanted && (!this.sentinel || this.sentinel.released)) await this.enable();
  }

  async disable(): Promise<void> {
    this.wanted = false;
    const s = this.sentinel;
    this.sentinel = null;
    this.set("off");
    if (s && !s.released) await s.release().catch(() => undefined);
  }

  private set(state: WakeState): WakeState {
    this.state = state;
    this.onChange(state);
    return state;
  }
}
