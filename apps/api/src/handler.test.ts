import { describe, expect, it } from "vitest";
import { TOPICS } from "@wonderlab/shared";
import { handleRequest } from "./handler.ts";
import { memoryStore } from "./store.ts";

const store = memoryStore(TOPICS);

async function get(path: string): Promise<Response> {
  return handleRequest(new Request(`http://wonderlab.test${path}`), store, new Date("2026-12-20T12:00:00Z"));
}

describe("API", () => {
  it("reports health with the catalog size", async () => {
    const response = await get("/api/health");
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ ok: true, topics: 60 });
  });

  it("lists bilingual categories", async () => {
    const response = await get("/api/categories");
    const body = (await response.json()) as {
      categories: Array<{ id: string; labels: { en: string; vi: string } }>;
    };
    expect(body.categories).toHaveLength(6);
    expect(body.categories[0]?.labels.vi).toBeTruthy();
  });

  it("filters topics by locale, level, category, and search", async () => {
    const response = await get("/api/topics?locale=vi&level=kids&category=science&q=trời");
    expect(response.status).toBe(200);
    const body = (await response.json()) as {
      topics: Array<{ slug: string; locale: string; level: string; title: string }>;
    };
    expect(body.topics.length).toBeGreaterThan(0);
    expect(body.topics.every((topic) => topic.locale === "vi" && topic.level === "kids")).toBe(
      true,
    );
    expect(body.topics.some((topic) => topic.slug === "why-the-sky-is-blue")).toBe(true);
  });

  it("returns a daily topic", async () => {
    const response = await get("/api/daily?locale=en&level=adult");
    const body = (await response.json()) as { date: string; topic: { slug: string } };
    expect(body.date).toBe("2026-12-20");
    expect(body.topic.slug).toBeTruthy();
    const daily = (await get("/api/daily?locale=en&level=adult").then((res) => res.json())) as {
      prediction: { en: { choices: string[] } };
    };
    expect(daily.prediction.en.choices).toHaveLength(3);
  });

  it("returns a full topic by slug", async () => {
    const response = await get("/api/topics/why-the-sky-is-blue");
    expect(response.status).toBe(200);
    const body = (await response.json()) as {
      content: { en: { deep_dive: { title: string } }; vi: { kids: { title: string } } };
    };
    expect(body.content.en.deep_dive.title).toBeTruthy();
    expect(body.content.vi.kids.title).toBeTruthy();
  });

  it("returns all 60 topics including the new slugs", async () => {
    const response = await get("/api/topics?locale=en&level=adult");
    const body = (await response.json()) as { topics: Array<{ slug: string }> };
    expect(body.topics).toHaveLength(60);
    expect(body.topics.some((topic) => topic.slug === "pho-broth-chemistry")).toBe(true);
    expect(body.topics.some((topic) => topic.slug === "why-the-sky-is-blue")).toBe(true);
    expect(body.topics.some((topic) => topic.slug === "why-do-cats-purr")).toBe(true);
    expect(body.topics.some((topic) => topic.slug === "con-dao-sea-turtles")).toBe(true);
    expect(body.topics.some((topic) => topic.slug === "my-son-cham-towers")).toBe(true);
    expect(body.topics.some((topic) => topic.slug === "hoi-an-japanese-bridge")).toBe(true);
    expect(body.topics.some((topic) => topic.slug === "great-barrier-reef-corals")).toBe(true);
    expect(body.topics.some((topic) => topic.slug === "vietnamese-water-puppetry")).toBe(true);
    expect(body.topics.some((topic) => topic.slug === "mu-cang-chai-rice-terraces")).toBe(true);
    expect(body.topics.some((topic) => topic.slug === "how-airplanes-fly")).toBe(false);
    expect(body.topics.some((topic) => topic.slug === "why-is-the-sky-blue")).toBe(false);
  });

  it("keeps Phase 1 topic fields and adds V1.1 enrichments", async () => {
    const response = await get("/api/topics/why-the-sky-is-blue");
    const body = (await response.json()) as {
      vocabulary: unknown[];
      widgetId: string;
      content: { en: { kids: { tryAtHome: { title: string }; previewQuestion: string } } };
    };
    expect(body.vocabulary.length).toBeGreaterThanOrEqual(3);
    expect(body.widgetId).toBe("sky-scattering");
    expect(body.content.en.kids.previewQuestion).toBeTruthy();
    expect(body.content.en.kids.tryAtHome.title).toBeTruthy();
  });

  it("returns 404 for the retired duplicate sky slug", async () => {
    const response = await get("/api/topics/why-is-the-sky-blue");
    expect(response.status).toBe(404);
  });

  it("returns one locale and level when requested", async () => {
    const response = await get("/api/topics/why-the-sky-is-blue?locale=vi&level=explorer");
    const body = (await response.json()) as { variant: { title: string }; locale: string };
    expect(body.locale).toBe("vi");
    expect(body.variant.title).toContain("Rayleigh");
  });

  it("rejects invalid query params", async () => {
    const response = await get("/api/topics?locale=fr");
    expect(response.status).toBe(400);
  });

  it("returns 404 for a missing topic", async () => {
    const response = await get("/api/topics/not-a-real-topic");
    expect(response.status).toBe(404);
  });
});
