import { describe, expect, it } from "vitest";
import { GRID_GAP, gridFor, headingFor, shelfFor } from "./grid.ts";
import { TEXT } from "./theme.ts";

describe("gridFor", () => {
  it("puts two cards beside each other on the narrowest phone", () => {
    expect(gridFor({ room: 328, least: 118, most: 2 })).toEqual({ columns: 2, cell: 158 });
  });

  it("still fits two at A+ and goes down to one at A++", () => {
    expect(gridFor({ room: 328, least: 118 * 1.3, most: 2 }).columns).toBe(2);
    expect(gridFor({ room: 328, least: 118 * 1.75, most: 2 })).toEqual({ columns: 1, cell: 328 });
  });

  it("shows more on a tablet, and never less than one", () => {
    expect(gridFor({ room: 688, least: 118, most: 2 }).columns).toBe(3);
    expect(gridFor({ room: 328, least: 900, most: 2 }).columns).toBe(1);
  });
});

describe("shelfFor", () => {
  it.each([[344, 118], [344, 118 * 1.3], [344, 118 * 1.75], [344, 118 * 3], [704, 118]])("shows part of one more card in %i with cards from %i", (room, least) => {
    const { columns, cell } = shelfFor({ room, least, most: 2 });
    const left = room - columns * (cell + GRID_GAP);
    expect(left).toBeGreaterThanOrEqual(40);
    expect(left).toBeLessThan(cell);
  });

  it("holds two cards on a phone, one at A++ and three on a tablet", () => {
    expect([[344, 118], [344, 118 * 1.75], [704, 118]].map(([room, least]) => shelfFor({ room: room!, least: least!, most: 2 }).columns)).toEqual([2, 1, 3]);
  });
});

describe("headingFor", () => {
  const phone = { most: "display", room: 328 } as const;

  it("keeps the size when every word fits", () => {
    expect(headingFor("How do superconductors float?", { ...phone, scale: 1 })).toBe(TEXT.display);
    expect(headingFor("Why is the sky blue at noon?", { ...phone, scale: 1.75 })).toBe(TEXT.display);
  });

  it("makes a heading smaller for a word that is wider than the line", () => {
    const size = headingFor("How do superconductors float?", { ...phone, scale: 1.75 });
    expect(size).toBeLessThan(TEXT.display);
    // The word is 7.77 times as wide as its letters are high.
    expect(size * 1.75 * 7.77).toBeLessThanOrEqual(328);
  });
});
