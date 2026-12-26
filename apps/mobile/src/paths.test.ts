import { FREE_TOPIC_SLUGS, WONDERS, getTopicBySlug } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import { PATHS, pathCover, readyPaths } from "./paths.ts";
import { ORDERED_WONDERS, PLUS_LABS } from "./wonders.ts";

const listed = PATHS.flatMap((path) => path.slugs);

describe("learning paths", () => {
  it("list 100 topics, each once", () => {
    expect(new Set(listed).size).toBe(listed.length);
    expect(listed).toHaveLength(100);
    expect(new Set(PATHS.map((path) => path.id)).size).toBe(PATHS.length);
  });

  it("point at real topics", () => {
    expect(listed.filter((slug) => !getTopicBySlug(slug))).toEqual([]);
  });

  it("include every wonder and every free topic", () => {
    for (const slug of [...WONDERS.map((wonder) => wonder.slug), ...FREE_TOPIC_SLUGS]) expect(listed).toContain(slug);
    expect(ORDERED_WONDERS).toHaveLength(WONDERS.length);
  });

  it("show only what can be played", () => {
    const ready = readyPaths(WONDERS.filter((wonder) => wonder.slug === "why-ice-floats"));
    expect(ready.map((path) => [path.id, path.wonders.map((wonder) => wonder.slug)])).toEqual([["water", ["why-ice-floats"]]]);
    expect(readyPaths([])).toEqual([]);
  });
});

it("shows only Plus wonders on the Plus page, each a different kind of lab", () => {
  expect(PLUS_LABS).toHaveLength(6);
  expect(PLUS_LABS.filter((wonder) => FREE_TOPIC_SLUGS.includes(wonder.slug))).toEqual([]);
  expect(new Set(PLUS_LABS.map((wonder) => wonder.lab.engine)).size).toBe(6);
});

it("has something free to play in every path", () => {
  const closed = PATHS.filter((path) => !path.slugs.some((slug) => FREE_TOPIC_SLUGS.includes(slug)));
  expect(closed.map((path) => path.id)).toEqual([]);
});

describe("path covers", () => {
  const ready = readyPaths(WONDERS);

  it("are pictures of their own path", () => {
    for (const { id, cover, slugs } of PATHS) expect(slugs, id).toContain(cover);
  });

  it("never repeat a picture that is on the screen", () => {
    for (const path of ready) {
      expect(pathCover(path, [])).toBe(path.cover);
      const other = pathCover(path, [path.cover, path.wonders[0].slug]);
      expect([path.cover, path.wonders[0].slug]).not.toContain(other);
      expect(path.slugs).toContain(other);
    }
  });
});
