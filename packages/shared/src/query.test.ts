import { describe, expect, it, vi } from "vitest";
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
  it.each(["Asia/Ho_Chi_Minh", "America/Los_Angeles", "UTC"])("changes at midnight in %s", (zone) => {
    vi.stubEnv("TZ", zone);
    const at = (day: number, hour: number) => dailyTopicIndex(new Date(2026, 11, day, hour), 20);
    const seen = [at(20, 0), at(20, 23), at(21, 0)];
    vi.unstubAllEnvs();
    expect(seen[1]).toBe(seen[0]);
    expect(seen[2]).toBe((seen[0]! + 1) % 20);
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
