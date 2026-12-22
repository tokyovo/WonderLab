import {
  TOPICS,
  getTopicBySlug,
  parseTopicSlug,
  summarizeTopic,
  type DepthLevel,
  type Locale,
} from "@wonderlab/shared";
import { describe, expect, it, vi } from "vitest";
import { CACHE_PREFIX, createApiClient } from "./api.ts";
import { createMemoryStore, type KeyValueStore } from "./storage.ts";

const BASE = "https://api.test/api";
const NOW = 1_700_000_000_000;

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function summaries(locale: Locale, level: DepthLevel) {
  return TOPICS.map((topic) => summarizeTopic(topic, locale, level));
}

function client(fetchImpl: typeof fetch, store: KeyValueStore = createMemoryStore(), timeoutMs = 50) {
  return createApiClient({ baseUrl: BASE, fetch: fetchImpl, store, now: () => NOW, timeoutMs });
}

const offline: typeof fetch = () => Promise.reject(new TypeError("Network request failed"));

describe("fetchTopics", () => {
  it("returns network data, builds the query, and writes the cache", async () => {
    const store = createMemoryStore();
    const fetchImpl = vi.fn<typeof fetch>(async () => jsonResponse({ topics: summaries("vi", "kids") }));
    const result = await client(fetchImpl, store).fetchTopics({ locale: "vi", level: "kids", category: "space" });

    expect(result.source).toBe("network");
    expect(result.value).toHaveLength(TOPICS.length);
    expect(String(fetchImpl.mock.calls[0]?.[0])).toBe(`${BASE}/topics?locale=vi&level=kids&category=space`);
    const cached = await store.getItem(`${CACHE_PREFIX}/topics?locale=vi&level=kids&category=space`);
    expect(JSON.parse(cached ?? "null")).toMatchObject({ savedAt: NOW });
  });

  it("falls back to the cached copy when offline", async () => {
    const store = createMemoryStore();
    await client(async () => jsonResponse({ topics: summaries("en", "adult") }), store).fetchTopics({
      locale: "en",
      level: "adult",
    });
    const result = await client(offline, store).fetchTopics({ locale: "en", level: "adult" });
    expect(result).toMatchObject({ source: "cache", cachedAt: NOW });
    expect(result.value).toHaveLength(TOPICS.length);
  });

  it("falls back to the bundled catalog with no cache", async () => {
    const result = await client(offline).fetchTopics({ locale: "vi", level: "deep_dive" });
    expect(result.source).toBe("bundled");
    expect(result.value).toHaveLength(TOPICS.length);
    expect(result.value.every((item) => item.locale === "vi" && item.level === "deep_dive")).toBe(true);
  });

  it("treats a malformed payload or wrong-locale summaries as a failure", async () => {
    const store = createMemoryStore();
    const malformed = await client(async () => jsonResponse({ topics: [{ slug: 1 }] }), store).fetchTopics({
      locale: "en",
      level: "kids",
    });
    expect(malformed.source).toBe("bundled");

    const wrongLocale = await client(async () => jsonResponse({ topics: summaries("en", "kids") }), store).fetchTopics({
      locale: "vi",
      level: "kids",
    });
    expect(wrongLocale.source).toBe("bundled");
    expect(wrongLocale.value.every((item) => item.locale === "vi")).toBe(true);
    expect(await store.getItem(`${CACHE_PREFIX}/topics?locale=vi&level=kids`)).toBeNull();
  });

  it("falls back on HTTP errors", async () => {
    const result = await client(async () => jsonResponse({ error: "boom" }, 500)).fetchTopics({
      locale: "en",
      level: "adult",
    });
    expect(result.source).toBe("bundled");
  });

  it("answers searches offline from the bundled catalog without caching them", async () => {
    const store = createMemoryStore();
    const result = await client(offline, store).fetchTopics({ locale: "en", level: "adult", q: "cats" });
    expect(result.source).toBe("bundled");
    expect(result.value.map((item) => item.slug)).toContain("why-do-cats-purr");
  });

  it("times out a hanging request and falls back", async () => {
    const hanging: typeof fetch = (_input, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => reject(new Error("aborted")));
      });
    const result = await client(hanging, createMemoryStore(), 10).fetchTopics({ locale: "en", level: "adult" });
    expect(result.source).toBe("bundled");
  });
});

describe("fetchDaily", () => {
  it("parses the network payload and falls back to cache, then the bundled daily pick", async () => {
    const store = createMemoryStore();
    const topic = TOPICS[3]!;
    const body = { topic: summarizeTopic(topic, "en", "explorer"), prediction: topic.prediction };
    const online = await client(async () => jsonResponse(body), store).fetchDaily({ locale: "en", level: "explorer" });
    expect(online).toMatchObject({ source: "network", value: { topic: { slug: topic.slug } } });

    const cached = await client(offline, store).fetchDaily({ locale: "en", level: "explorer" });
    expect(cached).toMatchObject({ source: "cache", value: { topic: { slug: topic.slug } } });

    const bundled = await client(offline).fetchDaily({ locale: "vi", level: "kids" });
    expect(bundled.source).toBe("bundled");
    expect(bundled.value.topic.locale).toBe("vi");
    expect(bundled.value.prediction.vi.choices).toHaveLength(3);
  });
});

describe("fetchTopic", () => {
  const slug = parseTopicSlug("why-do-cats-purr");

  it("returns the parsed network topic and caches it", async () => {
    const store = createMemoryStore();
    const result = await client(async () => jsonResponse(getTopicBySlug(slug)), store).fetchTopic(slug);
    expect(result).toMatchObject({ source: "network", value: { slug } });
    expect(await store.getItem(`${CACHE_PREFIX}/topics/${slug}`)).not.toBeNull();
    expect((await client(offline, store).fetchTopic(slug))?.source).toBe("cache");
  });

  it("rejects a payload for a different slug and uses the bundled topic", async () => {
    const other = getTopicBySlug("why-the-sky-is-blue");
    const result = await client(async () => jsonResponse(other)).fetchTopic(slug);
    expect(result).toMatchObject({ source: "bundled", value: { slug } });
  });

  it("returns null for a slug nobody knows", async () => {
    expect(await client(offline).fetchTopic(parseTopicSlug("not-a-real-topic"))).toBeNull();
  });

  it("ignores a corrupt cache entry", async () => {
    const store = createMemoryStore({ [`${CACHE_PREFIX}/topics/${slug}`]: "{not json" });
    expect((await client(offline, store).fetchTopic(slug))?.source).toBe("bundled");
  });

  it("still returns network data when the store cannot write", async () => {
    const broken: KeyValueStore = {
      getItem: async () => null,
      setItem: async () => {
        throw new Error("disk full");
      },
      removeItem: async () => undefined,
    };
    const result = await client(async () => jsonResponse(getTopicBySlug(slug)), broken).fetchTopic(slug);
    expect(result?.source).toBe("network");
  });
});
