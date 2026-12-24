import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GAP_MS, createDesk } from "./lab-sound-desk.ts";
import type { Cue } from "./lab-sound.ts";

const cue = (speed: number, more: Partial<Cue> = {}): Cue => ({ sound: "string-440", speed, volume: 1, rest: 0, lasts: null, then: null, ...more });

describe("the sound desk", () => {
  let log: (number | "hush")[];
  let desk: ReturnType<typeof createDesk>;
  beforeEach(() => {
    vi.useFakeTimers();
    log = [];
    desk = createDesk({ play: (one) => log.push(one.speed), hush: () => log.push("hush") });
  });
  afterEach(() => vi.useRealTimers());

  it("turns a drag into a few notes and ends on the last", () => {
    for (let i = 1; i <= 60; i++) {
      desk.change(cue(i));
      vi.advanceTimersByTime(16);
    }
    vi.advanceTimersByTime(1000);
    expect(log[0]).toBe(1);
    expect(log.at(-1)).toBe(60);
    expect(log.length).toBeLessThanOrEqual(Math.ceil((60 * 16) / GAP_MS) + 1);
    expect(log.length).toBeGreaterThan(3);
  });

  it("lets a tone go soon after the control stops", () => {
    desk.change(cue(1, { lasts: 900 }));
    vi.advanceTimersByTime(899);
    expect(log).toEqual([1]);
    vi.advanceTimersByTime(1);
    expect(log).toEqual([1, "hush"]);
    vi.advanceTimersByTime(60_000);
    expect(log).toEqual([1, "hush"]);
  });

  it("waits for a beat's control to rest", () => {
    for (let i = 1; i <= 10; i++) {
      desk.change(cue(i, { rest: 180 }));
      vi.advanceTimersByTime(100);
    }
    expect(log).toEqual([]);
    vi.advanceTimersByTime(80);
    expect(log).toEqual([10]);
  });

  it("keeps the news of a new band when the slider then comes to rest", () => {
    desk.change(cue(1));
    vi.advanceTimersByTime(50);
    desk.change(cue(2));
    vi.advanceTimersByTime(50);
    desk.change(cue(3, { rest: 140 }));
    vi.advanceTimersByTime(1000);
    expect(log).toEqual([1, 2]);
  });

  it("drops what was to follow when something else happens or it is hushed", () => {
    desk.change(cue(1, { then: cue(2) }));
    vi.advanceTimersByTime(500);
    expect(log).toEqual([1, 2]);
    desk.change(cue(3, { then: cue(4) }));
    desk.hush();
    vi.advanceTimersByTime(500);
    expect(log).toEqual([1, 2, 3, "hush"]);
  });
});
