// Discoveries are rows in D1. Their pictures and the finished list are files in
// R2. The seed step parses every item before it writes, so the JSON here goes
// out as it is stored.
import { isTopicSlug } from "@wonderlab/shared";

export type StoredDiscovery = { readonly version: string; readonly itemJson: string };

export type DiscoveryStore = {
  // Changes whenever the list does. Null before the first seed.
  listTag(): Promise<string | null>;
  get(slug: string): Promise<StoredDiscovery | null>;
  // A file by its name from listKey, pictureKey or coverKey.
  file(key: string): Promise<ReadableStream | Uint8Array<ArrayBuffer> | null>;
};

export const noDiscoveries: DiscoveryStore = { listTag: async () => null, get: async () => null, file: async () => null };

// The whole list as it is sent. Building it from 900 rows took more processor
// time than a Worker gets on the free plan. No slug has an underscore, so this
// can't meet a picture.
export function listKey(tag: string): string {
  return `discoveries/_list/${tag}.json`;
}

// A picture's name holds its version, so an address kept forever can never
// show a newer or older picture. scripts/seed-discoveries.ts writes these.
export function pictureKey(slug: string, version: string): string {
  return `discoveries/${slug}/${version}.jpg`;
}

// The small picture for a card in the list. Drawings have none.
export function coverKey(slug: string, version: string): string {
  return `discoveries/${slug}/${version}-cover.jpg`;
}

const isVersion = (value: string): boolean => /^[0-9a-f]{16}$/.test(value);

// Cloudflare marks a tag as weak when it compresses the answer.
function hasTag(header: string | null, tag: string): boolean {
  return (header ?? "").split(",").some((sent) => sent.trim().replace(/^W\//, "") === tag);
}

const json = (body: BodyInit, headers: Record<string, string> = {}) =>
  new Response(body, { headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-cache", ...headers } });

// Null when there is no such Discovery, picture or address.
export async function answerDiscoveries(path: string, url: URL, request: Request, store: DiscoveryStore): Promise<Response | null> {
  if (path === "/api/discoveries") {
    const stored = await store.listTag();
    if (stored === null) return json('{"discoveries":[]}');
    const tag = `"${stored}"`;
    const headers = { ETag: tag, "Cache-Control": "no-cache" };
    if (hasTag(request.headers.get("If-None-Match"), tag)) return new Response(null, { status: 304, headers });
    const list = await store.file(listKey(stored));
    // An error keeps the list a phone has. An empty one would replace it.
    if (!list) throw new Error("The list of Discoveries is missing");
    return json(list, headers);
  }

  const [, slug = "", file] = path.match(/^\/api\/discoveries\/([^/]+)(?:\/(picture|cover))?$/) ?? [];
  if (!isTopicSlug(slug)) return null;
  if (!file) {
    const found = await store.get(slug);
    return found && json(`{"version":"${found.version}","discovery":${found.itemJson}}`);
  }

  const asked = url.searchParams.get("v");
  if (asked !== null && !isVersion(asked)) return null;
  // The list names a version with every card, so a cover is never asked for without one.
  if (file === "cover" && asked === null) return null;
  const version = asked ?? (await store.get(slug))?.version;
  const body = version === undefined ? null : await store.file((file === "cover" ? coverKey : pictureKey)(slug, version));
  if (!body) return null;
  return new Response(body, {
    headers: {
      "Content-Type": "image/jpeg",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": asked === null ? "no-cache" : "public, max-age=31536000, immutable",
    },
  });
}
