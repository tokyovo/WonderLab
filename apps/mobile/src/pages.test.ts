import { describe, expect, it } from "vitest";
import { pageOf, rowsOf, upTo } from "./pages.ts";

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

it("grows a list by one page at a time until all of it shows", () => {
  expect([0, 1, 2].map((index) => upTo(list, index, 10).length)).toEqual([10, 20, 23]);
});

it("lays a list out in rows and keeps every item", () => {
  expect(rowsOf([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  expect(rowsOf([], 2)).toEqual([]);
});
