// Discoveries are rows in D1 and pictures in R2. The seed step parses every
// item before it writes, so the JSON here goes out as it is stored.
import { isTopicSlug } from "@wonderlab/shared";

export type StoredCard = { readonly slug: string; readonly version: string; readonly cardJson: string };
export type StoredDiscovery = { readonly version: string; readonly itemJson: string };

export type DiscoveryStore = {
  // Changes whenever the list does. Null before the first seed.
  listTag(): Promise<string | null>;
  cards(): Promise<readonly StoredCard[]>;
  get(slug: string): Promise<StoredDiscovery | null>;
  // A file by its name from pictureKey or coverKey.
  picture(key: string): Promise<ReadableStream | Uint8Array<ArrayBuffer> | null>;
};

export const noDiscoveries: DiscoveryStore = { listTag: async () => null, cards: async () => [], get: async () => null, picture: async () => null };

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

const json = (body: string, headers: Record<string, string> = {}) =>
  new Response(body, { headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-cache", ...headers } });

// Null when there is no such Discovery, picture or address.
export async function answerDiscoveries(path: string, url: URL, request: Request, store: DiscoveryStore): Promise<Response | null> {
  if (path === "/api/discoveries") {
    // Read before the cards: a seed in between then only means one more full answer.
    const stored = await store.listTag();
    const tag = stored && `"${stored}"`;
    const headers: Record<string, string> = tag ? { ETag: tag, "Cache-Control": "no-cache" } : {};
    if (tag && hasTag(request.headers.get("If-None-Match"), tag)) return new Response(null, { status: 304, headers });
    const cards = await store.cards();
    return json(`{"discoveries":[${cards.map((card) => `{"version":"${card.version}","card":${card.cardJson}}`).join(",")}]}`, headers);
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
  const body = version === undefined ? null : await store.picture((file === "cover" ? coverKey : pictureKey)(slug, version));
  if (!body) return null;
  return new Response(body, {
    headers: {
      "Content-Type": "image/jpeg",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": asked === null ? "no-cache" : "public, max-age=31536000, immutable",
    },
  });
}
