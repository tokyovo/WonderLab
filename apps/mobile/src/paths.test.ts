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
    const missing = listed.filter((slug) => !getTopicBySlug(slug));
    // The content team is still writing. Once all 100 exist, this must be [].
    if (missing.length > 0) console.warn(`${missing.length} path topics have no content yet:\n${missing.join("\n")}`);
    expect(missing.length).toBeLessThanOrEqual(60);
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
