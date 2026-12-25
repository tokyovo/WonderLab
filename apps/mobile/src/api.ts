// Every topic and wonder this build knows is inside the app, so playing,
// searching and reading them never touch the network. The app asks our server
// for two things only: a topic a link names that this version does not have,
// and Discoveries (see discovery-library.ts).
import { parseTopic, type Topic, type TopicSlug } from "@wonderlab/shared";
import { API_BASE_URL } from "./config.ts";

export const DEFAULT_TIMEOUT_MS = 8000;

export type Server = {
  readonly baseUrl: string;
  readonly fetch: typeof fetch;
  readonly timeoutMs?: number;
};

// Browsers reject a fetch that is called as a method of another object.
export const ourServer: Server = { baseUrl: API_BASE_URL, fetch: (input, init) => fetch(input, init) };

export type TopicLookup = (slug: TopicSlug) => Promise<Topic | null>;

// Reading the answer counts toward the time limit too.
export async function ask<T>(server: Server, path: string, read: (response: Response) => Promise<T>, headers: Readonly<Record<string, string>> = {}): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), server.timeoutMs ?? DEFAULT_TIMEOUT_MS);
  try {
    return await read(await server.fetch(`${server.baseUrl}${path}`, { headers: { ...headers }, signal: controller.signal }));
  } finally {
    clearTimeout(timer);
  }
}

// Resolves to null when the server says there is no such topic, and rejects
// when it cannot be asked or its answer makes no sense.
export function createTopicLookup(server: Server): TopicLookup {
  return (slug) =>
    ask(
      server,
      `/topics/${encodeURIComponent(slug)}`,
      async (response) => {
        if (response.status === 404) return null;
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const parsed = parseTopic(await response.json());
        if (!parsed.ok || parsed.value.slug !== slug) throw new Error("The server sent a different topic");
        return parsed.value;
      },
      { accept: "application/json" },
    );
}
