import { FREE_TOPIC_SLUGS, WONDERS, getTopicBySlug } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import { PATHS, readyPaths } from "./paths.ts";
import { ORDERED_WONDERS } from "./wonders.ts";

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
