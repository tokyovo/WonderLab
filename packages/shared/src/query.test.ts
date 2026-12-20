import { describe, expect, it } from "vitest";
import { TOPICS, getTopicBySlug } from "./catalog.ts";
import {
  dailyTopicIndex,
  filterTopics,
  pickDailyTopic,
  summarizeTopic,
} from "./query.ts";

describe("filterTopics", () => {
  it("filters by category", () => {
    const result = filterTopics(TOPICS, { locale: "en", category: "history" });
    expect(result.some((item) => item.slug === "great-pyramid")).toBe(true);
    expect(result.every((item) => item.category === "history")).toBe(true);
  });

  it("searches localized titles and vocabulary", () => {
    const result = filterTopics(TOPICS, { locale: "vi", q: "Rayleigh" });
    expect(result.some((item) => item.slug === "why-the-sky-is-blue")).toBe(true);
  });
});

describe("daily topic", () => {
  it("is stable for a UTC calendar day", () => {
    const morning = new Date("2026-12-20T01:00:00Z");
    const evening = new Date("2026-12-20T23:00:00Z");
    expect(dailyTopicIndex(morning, 20)).toBe(dailyTopicIndex(evening, 20));
  });

  it("picks a topic from the catalog", () => {
    const picked = pickDailyTopic(TOPICS, new Date("2026-12-20T00:00:00Z"));
    expect(TOPICS).toContain(picked);
  });
});

describe("summarizeTopic", () => {
  it("returns the requested locale and level", () => {
    const topic = getTopicBySlug("pho-broth-chemistry");
    expect(topic).toBeTruthy();
    const summary = summarizeTopic(topic!, "vi", "adult");
    expect(summary.title).toBe(topic!.content.vi.adult.title);
    expect(summary.locale).toBe("vi");
    expect(summary.level).toBe("adult");
  });
});
