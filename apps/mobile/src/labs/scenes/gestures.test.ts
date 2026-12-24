import { describe, expect, it } from "vitest";
import { bearing, carry, rub, spin, stretch, swings, tempo, type Values } from "./gestures.ts";

function slider(value: number, min = 0, max = 10): Values & { now: () => number } {
  let now = value;
  const set = (_: number, next: number) => void (now = Math.min(max, Math.max(min, Math.round(next))));
  return { now: () => now, get: () => now, set, step: (i, by) => { const old = now; set(i, now + by); return now - old; } };
}
const RIGHT = { x: 1, y: 0 };

describe("carry", () => {
  it("keeps the object under the finger", () => {
    const s = slider(3);
    const touch = carry(s, 0, RIGHT, 10)({ x: 50, y: 50 });
    touch.move?.({ x: 81, y: 90 });
    expect(s.now()).toBe(6);
    touch.move?.({ x: 50, y: 50 });
    expect(s.now()).toBe(3);
  });
  it("waits at the end of the slider until the finger is back", () => {
    const s = slider(9);
    const touch = carry(s, 0, RIGHT, 10)({ x: 0, y: 0 });
    touch.move?.({ x: 100, y: 0 });
    touch.move?.({ x: 0, y: 0 });
    expect(s.now()).toBe(9);
  });
});

it("stretch grows away from the centre and shrinks toward it", () => {
  const s = slider(5);
  const touch = stretch(s, 0, { x: 0, y: 0 }, 10)({ x: -40, y: 0 });
  touch.move?.({ x: -60, y: 0 });
  expect(s.now()).toBe(7);
  touch.move?.({ x: -10, y: 0 });
  expect(s.now()).toBe(2);
});

describe("rub", () => {
  it("adds up over many strokes", () => {
    const s = slider(0);
    for (let i = 0; i < 3; i++) rub(s, 0, RIGHT, 10)({ x: 0, y: 0 }).move?.({ x: 21, y: 0 });
    expect(s.now()).toBe(6);
  });
  it("turns back at once after pushing past the end", () => {
    const s = slider(9);
    const touch = rub(s, 0, RIGHT, 10)({ x: 0, y: 0 });
    touch.move?.({ x: 100, y: 0 });
    touch.move?.({ x: 80, y: 0 });
    expect(s.now()).toBe(8);
  });
});

it("spin counts turns both ways, across the seam of the circle", () => {
  const s = slider(5);
  const touch = spin(s, 0, { x: 0, y: 0 }, 90)({ x: 10, y: 0 });
  for (const p of [{ x: 0, y: 10 }, { x: -10, y: 0 }, { x: 0, y: -10 }, { x: 10, y: 0 }]) touch.move?.(p);
  expect(s.now()).toBe(9);
  touch.move?.({ x: 0, y: -10 });
  expect(s.now()).toBe(8);
});

it("swings reports the width of each swing, and ignores a trembling finger", () => {
  const widths: number[] = [];
  const at = swings(0, (width) => widths.push(width));
  for (const y of [2, -1, 30, 29, 30, -10, 20]) at(y);
  expect(widths).toEqual([30, 40]);
});

it("tempo follows the taps and starts again after a pause", () => {
  const tap = tempo();
  expect(tap(0)).toBeNull();
  expect(tap(500)).toBe(120);
  expect(tap(1000)).toBe(120);
  expect(tap(9000)).toBeNull();
  expect(tap(10_000)).toBe(60);
});

it("bearing is 0 up, 90 right and 180 down from either side", () => {
  const o = { x: 0, y: 0 };
  expect(bearing(o, { x: 0, y: -5 })).toBe(0);
  expect(bearing(o, { x: 5, y: 0 })).toBe(90);
  expect(bearing(o, { x: -0.1, y: 5 })).toBe(180);
  expect(bearing(o, { x: 0.1, y: 5 })).toBeCloseTo(178.9, 0);
});
