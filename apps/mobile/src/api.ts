// Every topic this build knows is inside the app, so lists, search, Today's
// Wonder and those articles never touch the network. This is the only request
// the app makes: a link to a topic it does not have, from another version.
import { parseTopic, type Topic, type TopicSlug } from "@wonderlab/shared";

export const DEFAULT_TIMEOUT_MS = 8000;

export type TopicLookupOptions = {
  readonly baseUrl: string;
  readonly fetch: typeof fetch;
  readonly timeoutMs?: number;
};

export type TopicLookup = (slug: TopicSlug) => Promise<Topic | null>;

// Resolves to null when the server says there is no such topic, and rejects
// when it cannot be asked or its answer makes no sense.
export function createTopicLookup({ baseUrl, fetch, timeoutMs = DEFAULT_TIMEOUT_MS }: TopicLookupOptions): TopicLookup {
  return async (slug) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(`${baseUrl}/topics/${encodeURIComponent(slug)}`, {
        headers: { accept: "application/json" },
        signal: controller.signal,
      });
      if (response.status === 404) return null;
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const parsed = parseTopic(await response.json());
      if (!parsed.ok || parsed.value.slug !== slug) throw new Error("The server sent a different topic");
      return parsed.value;
    } finally {
      clearTimeout(timer);
    }
  };
}
