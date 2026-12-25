import { describe, expect, it } from "vitest";
import { pageOf } from "./pages.ts";

const list = Array.from({ length: 23 }, (_, i) => i);

describe("pageOf", () => {
  it("shows every item once across the pages", () => {
    const { count } = pageOf(list, 0, 10);
    expect(count).toBe(3);
    expect(Array.from({ length: count }, (_, index) => pageOf(list, index, 10).items).flat()).toEqual(list);
  });
  it("has no empty last page when the list fills its pages", () => {
    expect(pageOf(list.slice(0, 20), 1, 10)).toMatchObject({ index: 1, count: 2 });
  });
  it("falls back to the last page when the list shrinks", () => {
    expect(pageOf(list.slice(0, 11), 2, 10)).toEqual({ items: [10], index: 1, count: 2 });
  });
  it("gives an empty list one empty page", () => {
    expect(pageOf([], 0, 10)).toEqual({ items: [], index: 0, count: 1 });
  });
});
