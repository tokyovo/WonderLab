import { describe, expect, it } from "vitest";
import { FREE_TOPIC_SLUGS, topicAccess } from "./access.ts";
import { TOPICS } from "./catalog.ts";
import { CATEGORIES } from "./domain.ts";

const FREE = "why-do-cats-purr";
const PLUS = "octopus-rna-and-color";

describe("FREE_TOPIC_SLUGS", () => {
  it("lists 15 different topics that all exist in the catalog", () => {
    const catalog = new Set<string>(TOPICS.map((topic) => topic.slug));
    expect(new Set(FREE_TOPIC_SLUGS).size).toBe(15);
    expect(FREE_TOPIC_SLUGS.filter((slug) => !catalog.has(slug))).toEqual([]);
  });

  it("gives every category at least one free topic", () => {
    const free = TOPICS.filter((topic) => FREE_TOPIC_SLUGS.includes(topic.slug));
    const covered = new Set(free.map((topic) => topic.category));
    expect(CATEGORIES.filter((category) => !covered.has(category))).toEqual([]);
  });
});

describe("topicAccess", () => {
  it("opens free topics and locks the rest without Plus", () => {
    expect(topicAccess(FREE, false, null)).toBe("open");
    expect(topicAccess(PLUS, false, null)).toBe("locked");
  });

  it("opens everything with Plus", () => {
    expect(TOPICS.filter((topic) => topicAccess(topic.slug, true, null) === "locked")).toEqual([]);
  });

  it("opens a Plus topic only on the day it is Today's Wonder", () => {
    expect(topicAccess(PLUS, false, PLUS)).toBe("open");
    expect(topicAccess(PLUS, false, FREE)).toBe("locked");
  });

  it("locks a topic this app version does not know, unless the reader has Plus", () => {
    expect(topicAccess("added-by-a-newer-server", false, null)).toBe("locked");
    expect(topicAccess("added-by-a-newer-server", true, null)).toBe("open");
  });

  it("never charges for a topic whose Deep Dive is shorter than its Adult text", () => {
    const words = (text: string) => text.split(/\s+/).length;
    const thin = TOPICS.filter(({ content }) => words(content.en.deep_dive.body) < words(content.en.adult.body));
    expect(thin.map(({ slug }) => slug).filter((slug) => topicAccess(slug, false, null) === "locked")).toEqual([]);
  });
});
