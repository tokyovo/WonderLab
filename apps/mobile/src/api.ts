import {
  TOPICS,
  filterTopics,
  getTopicBySlug,
  parsePrediction,
  parseTopic,
  parseTopicSummary,
  pickDailyTopic,
  summarizeTopic,
  type Category,
  type DepthLevel,
  type Locale,
  type Prediction,
  type Topic,
  type TopicSlug,
  type TopicSummary,
} from "@wonderlab/shared";
import type { KeyValueStore } from "./storage.ts";

export type Loaded<T> =
  | { readonly source: "network"; readonly value: T }
  | { readonly source: "cache"; readonly value: T; readonly cachedAt: number }
  | { readonly source: "bundled"; readonly value: T };

export type TopicsRequest = {
  readonly locale: Locale;
  readonly level: DepthLevel;
  readonly category?: Category | undefined;
  readonly q?: string | undefined;
};

export type DailyRequest = { readonly locale: Locale; readonly level: DepthLevel };

export type Daily = { readonly topic: TopicSummary; readonly prediction: Prediction };

export type ApiClient = {
  fetchTopics(request: TopicsRequest): Promise<Loaded<readonly TopicSummary[]>>;
  fetchDaily(request: DailyRequest): Promise<Loaded<Daily>>;
  // null when the slug is unknown to the network, the cache, and the bundled catalog.
  fetchTopic(slug: TopicSlug): Promise<Loaded<Topic> | null>;
};

export type ApiClientOptions = {
  readonly baseUrl: string;
  readonly fetch: typeof fetch;
  readonly store: KeyValueStore;
  readonly now?: () => number;
  readonly timeoutMs?: number;
};

export const CACHE_PREFIX = "wonderlab.cache.v1:";
export const DEFAULT_TIMEOUT_MS = 8000;

type Remote<T> = {
  readonly path: string;
  // Search results are not cached: the bundled catalog answers them offline.
  readonly cacheKey: string | null;
  readonly parse: (body: unknown) => T | null;
};

export function createApiClient(options: ApiClientOptions): ApiClient {
  const now = options.now ?? Date.now;
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  async function request(path: string): Promise<unknown> {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const timedOut = new Promise<never>((_, reject) => {
      timer = setTimeout(() => {
        controller.abort();
        reject(new Error(`Timed out after ${timeoutMs}ms`));
      }, timeoutMs);
    });
    const body = options
      .fetch(`${options.baseUrl}${path}`, {
        headers: { accept: "application/json" },
        signal: controller.signal,
      })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<unknown>;
      });
    try {
      return await Promise.race([body, timedOut]);
    } finally {
      clearTimeout(timer);
    }
  }

  async function readCache<T>(remote: Remote<T>): Promise<Loaded<T> | null> {
    if (remote.cacheKey === null) return null;
    try {
      const entry: unknown = JSON.parse((await options.store.getItem(remote.cacheKey)) ?? "null");
      if (typeof entry !== "object" || entry === null) return null;
      if (!("savedAt" in entry) || typeof entry.savedAt !== "number" || !("body" in entry)) {
        return null;
      }
      const value = remote.parse(entry.body);
      return value === null ? null : { source: "cache", value, cachedAt: entry.savedAt };
    } catch {
      return null;
    }
  }

  async function writeCache(cacheKey: string | null, body: unknown): Promise<void> {
    if (cacheKey === null) return;
    try {
      await options.store.setItem(cacheKey, JSON.stringify({ savedAt: now(), body }));
    } catch {
      // A full or broken store must not turn a good response into a failure.
    }
  }

  async function loadRemote<T>(remote: Remote<T>): Promise<Loaded<T> | null> {
    try {
      const body = await request(remote.path);
      const value = remote.parse(body);
      if (value !== null) {
        await writeCache(remote.cacheKey, body);
        return { source: "network", value };
      }
    } catch {
      // Offline, timed out, HTTP error, or not JSON: fall back to the saved copy.
    }
    return readCache(remote);
  }

  return {
    async fetchTopics(req) {
      const q = req.q?.trim() ?? "";
      const params = new URLSearchParams({ locale: req.locale, level: req.level });
      if (req.category) params.set("category", req.category);
      if (q) params.set("q", q);
      const path = `/topics?${params}`;
      const remote = await loadRemote({
        path,
        cacheKey: q ? null : CACHE_PREFIX + path,
        parse: (body) => parseTopicsBody(body, req),
      });
      return (
        remote ?? {
          source: "bundled",
          value: filterTopics(TOPICS, { locale: req.locale, category: req.category, q }).map(
            (topic) => summarizeTopic(topic, req.locale, req.level),
          ),
        }
      );
    },

    async fetchDaily(req) {
      const path = `/daily?${new URLSearchParams({ locale: req.locale, level: req.level })}`;
      const remote = await loadRemote({
        path,
        cacheKey: CACHE_PREFIX + path,
        parse: (body) => parseDailyBody(body, req),
      });
      if (remote) return remote;
      const topic = pickDailyTopic(TOPICS, new Date(now()));
      return {
        source: "bundled",
        value: { topic: summarizeTopic(topic, req.locale, req.level), prediction: topic.prediction },
      };
    },

    async fetchTopic(slug) {
      const path = `/topics/${encodeURIComponent(slug)}`;
      const remote = await loadRemote({
        path,
        cacheKey: CACHE_PREFIX + path,
        parse: (body) => {
          const parsed = parseTopic(body);
          return parsed.ok && parsed.value.slug === slug ? parsed.value : null;
        },
      });
      if (remote) return remote;
      const topic = getTopicBySlug(slug);
      return topic ? { source: "bundled", value: topic } : null;
    },
  };
}

// A summary in the wrong locale or level is malformed for this request: the
// app never shows English copy as a stand-in for Vietnamese, or Kids for Deep Dive.
function matchesRequest(summary: TopicSummary, req: DailyRequest): boolean {
  return summary.locale === req.locale && summary.level === req.level;
}

function parseTopicsBody(body: unknown, req: TopicsRequest): readonly TopicSummary[] | null {
  if (typeof body !== "object" || body === null || !("topics" in body)) return null;
  if (!Array.isArray(body.topics)) return null;
  const topics: TopicSummary[] = [];
  for (const item of body.topics) {
    const parsed = parseTopicSummary(item);
    if (!parsed.ok || !matchesRequest(parsed.value, req)) return null;
    topics.push(parsed.value);
  }
  return topics;
}

function parseDailyBody(body: unknown, req: DailyRequest): Daily | null {
  if (typeof body !== "object" || body === null) return null;
  if (!("topic" in body) || !("prediction" in body)) return null;
  const topic = parseTopicSummary(body.topic);
  const prediction = parsePrediction(body.prediction);
  if (!topic.ok || !prediction.ok || !matchesRequest(topic.value, req)) return null;
  return { topic: topic.value, prediction: prediction.value };
}
