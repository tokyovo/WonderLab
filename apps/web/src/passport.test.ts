import { CATEGORIES, DEPTH_LEVELS, TOPICS, type Category } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import {
  EMPTY_PASSPORT,
  categoryStamps,
  milestones,
  readPassport,
  recordVisit,
  writePassport,
  type Passport,
} from "./passport.ts";

function firstSlugIn(category: Category): string {
  const topic = TOPICS.find((item) => item.category === category);
  if (!topic) throw new Error(`No topic in ${category}`);
  return topic.slug;
}

describe("recordVisit", () => {
  it("records a topic and level once, however often it is visited", () => {
    const once = recordVisit(EMPTY_PASSPORT, "why-the-sky-is-blue", "kids");
    const twice = recordVisit(once, "why-the-sky-is-blue", "kids");
    expect(twice).toBe(once);
    expect(twice).toEqual({ explored: ["why-the-sky-is-blue"], climbed: ["why-the-sky-is-blue:kids"] });
  });

  it("adds a new level without duplicating the topic", () => {
    const passport = recordVisit(
      recordVisit(EMPTY_PASSPORT, "why-the-sky-is-blue", "kids"),
      "why-the-sky-is-blue",
      "deep_dive",
    );
    expect(passport.explored).toEqual(["why-the-sky-is-blue"]);
    expect(passport.climbed).toEqual(["why-the-sky-is-blue:kids", "why-the-sky-is-blue:deep_dive"]);
  });
});

describe("passport storage", () => {
  it("round-trips through localStorage", () => {
    const passport = recordVisit(
      recordVisit(EMPTY_PASSPORT, "why-the-sky-is-blue", "adult"),
      "roman-concrete",
      "explorer",
    );
    writePassport(passport);
    expect(readPassport()).toEqual(passport);
  });

  it("starts empty when storage is missing or not a passport", () => {
    expect(readPassport()).toEqual(EMPTY_PASSPORT);
    for (const raw of ["{not json", "null", "42", "[]", '"text"']) {
      localStorage.setItem("wonderlab.passport", raw);
      expect(readPassport()).toEqual(EMPTY_PASSPORT);
    }
  });

  it("keeps valid entries and drops invalid or duplicate ones", () => {
    localStorage.setItem(
      "wonderlab.passport",
      JSON.stringify({
        explored: ["why-the-sky-is-blue", 42, "Not A Slug", "why-the-sky-is-blue", null],
        climbed: [
          "why-the-sky-is-blue:kids",
          "why-the-sky-is-blue:expert",
          "why-the-sky-is-blue:kids:extra",
          "why-the-sky-is-blue:kids",
          7,
        ],
      }),
    );
    expect(readPassport()).toEqual({
      explored: ["why-the-sky-is-blue"],
      climbed: ["why-the-sky-is-blue:kids"],
    });
  });
});

describe("categoryStamps", () => {
  it("lists one unearned stamp per catalog category, in category order", () => {
    const stamps = categoryStamps(EMPTY_PASSPORT, TOPICS);
    expect(stamps.map((stamp) => stamp.category)).toEqual([...CATEGORIES]);
    expect(stamps.every((stamp) => !stamp.earned && stamp.explored === 0)).toBe(true);
    expect(stamps.reduce((sum, stamp) => sum + stamp.total, 0)).toBe(TOPICS.length);
  });

  it("earns a category stamp on the first topic explored there", () => {
    const space = firstSlugIn("space");
    const history = firstSlugIn("history");
    let passport: Passport = recordVisit(EMPTY_PASSPORT, space, "kids");
    passport = recordVisit(passport, space, "adult");
    passport = recordVisit(passport, history, "kids");
    const stamps = categoryStamps(passport, TOPICS);
    const byCategory = new Map(stamps.map((stamp) => [stamp.category, stamp]));
    expect(byCategory.get("space")).toEqual({
      category: "space",
      explored: 1,
      total: TOPICS.filter((topic) => topic.category === "space").length,
      earned: true,
    });
    expect(byCategory.get("history")?.earned).toBe(true);
    expect(stamps.filter((stamp) => stamp.earned)).toHaveLength(2);
  });

  it("ignores explored slugs that are not in the catalog", () => {
    const passport = recordVisit(EMPTY_PASSPORT, "a-retired-topic", "kids");
    expect(categoryStamps(passport, TOPICS).some((stamp) => stamp.earned)).toBe(false);
  });
});

describe("milestones", () => {
  it("earns the summit after all four levels of one topic, and first-word after one saved word", () => {
    expect(milestones(EMPTY_PASSPORT, 0)).toEqual([
      { id: "summit", earned: false },
      { id: "first-word", earned: false },
    ]);
    const threeLevels = DEPTH_LEVELS.slice(0, 3).reduce<Passport>(
      (passport, level) => recordVisit(passport, "why-the-sky-is-blue", level),
      EMPTY_PASSPORT,
    );
    expect(milestones(threeLevels, 1)).toEqual([
      { id: "summit", earned: false },
      { id: "first-word", earned: true },
    ]);
    const allLevels = recordVisit(threeLevels, "why-the-sky-is-blue", "deep_dive");
    expect(milestones(allLevels, 0)[0]).toEqual({ id: "summit", earned: true });
  });
});
