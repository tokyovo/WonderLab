import { getTopicBySlug, parseTopicSlug } from "@wonderlab/shared";
import { describe, expect, it, vi } from "vitest";
import { createTopicLookup } from "./api.ts";

const BASE = "https://api.test/api";
const cats = getTopicBySlug("why-do-cats-purr")!;
const unknown = parseTopicSlug("a-newer-topic");
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

describe("createTopicLookup", () => {
  it("asks the server for a topic the app does not have", async () => {
    const fetch = vi.fn<typeof globalThis.fetch>(async () => json({ ...cats, slug: unknown }));
    const topic = await createTopicLookup({ baseUrl: BASE, fetch })(unknown);
    expect(topic?.slug).toBe(unknown);
    expect(fetch.mock.calls.map(([url]) => String(url))).toEqual([`${BASE}/topics/a-newer-topic`]);
  });

  it("tells a topic that does not exist from a server that cannot answer", async () => {
    const ask = (fetch: typeof globalThis.fetch) => createTopicLookup({ baseUrl: BASE, fetch, timeoutMs: 10 })(unknown);
    expect(await ask(async () => json({ error: "not found" }, 404))).toBeNull();
    await expect(ask(async () => json({}, 500))).rejects.toThrow();
    await expect(ask(async () => json({ slug: 1 }))).rejects.toThrow();
    await expect(ask(async () => json(cats))).rejects.toThrow();
    await expect(ask(() => Promise.reject(new TypeError("offline")))).rejects.toThrow();
    const silent: typeof globalThis.fetch = (_url, init) =>
      new Promise((_resolve, reject) => init?.signal?.addEventListener("abort", () => reject(new Error("aborted"))));
    await expect(ask(silent)).rejects.toThrow("aborted");
  });
});
