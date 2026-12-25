import { describe, expect, it } from "vitest";
import { gridFor } from "./grid.ts";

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
