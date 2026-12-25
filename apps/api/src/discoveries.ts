// Discoveries are rows in D1 and pictures in R2. The seed step parses every
// item before it writes, so the JSON here goes out as it is stored.
import { isTopicSlug } from "@wonderlab/shared";

export type StoredCard = { readonly slug: string; readonly version: string; readonly cardJson: string };
export type StoredDiscovery = { readonly version: string; readonly itemJson: string };

export type DiscoveryStore = {
  cards(): Promise<readonly StoredCard[]>;
  get(slug: string): Promise<StoredDiscovery | null>;
  picture(slug: string, version: string): Promise<ReadableStream | Uint8Array<ArrayBuffer> | null>;
};

export const noDiscoveries: DiscoveryStore = { cards: async () => [], get: async () => null, picture: async () => null };

// A picture's name holds its version, so an address kept forever can never
// show a newer or older picture. scripts/seed-discoveries.ts writes these.
export function pictureKey(slug: string, version: string): string {
  return `discoveries/${slug}/${version}.jpg`;
}

const isVersion = (value: string): boolean => /^[0-9a-f]{16}$/.test(value);

// The list changes when an item is added, removed, moved or gets a new version.
async function listTag(cards: readonly StoredCard[]): Promise<string> {
  const bytes = new TextEncoder().encode(cards.map((card) => `${card.slug}:${card.version}`).join("\n"));
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return `"${[...digest.slice(0, 8)].map((byte) => byte.toString(16).padStart(2, "0")).join("")}"`;
}

// Cloudflare marks a tag as weak when it compresses the answer.
function hasTag(header: string | null, tag: string): boolean {
  return (header ?? "").split(",").some((sent) => sent.trim().replace(/^W\//, "") === tag);
}

const json = (body: string, headers: Record<string, string> = {}) =>
  new Response(body, { headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-cache", ...headers } });

// Null when there is no such Discovery, picture or address.
export async function answerDiscoveries(path: string, url: URL, request: Request, store: DiscoveryStore): Promise<Response | null> {
  if (path === "/api/discoveries") {
    const cards = await store.cards();
    const tag = await listTag(cards);
    const headers = { ETag: tag, "Cache-Control": "no-cache" };
    if (hasTag(request.headers.get("If-None-Match"), tag)) return new Response(null, { status: 304, headers });
    return json(`{"discoveries":[${cards.map((card) => `{"version":"${card.version}","card":${card.cardJson}}`).join(",")}]}`, headers);
  }

  const [, slug = "", picture] = path.match(/^\/api\/discoveries\/([^/]+)(\/picture)?$/) ?? [];
  if (!isTopicSlug(slug)) return null;
  if (!picture) {
    const found = await store.get(slug);
    return found && json(`{"version":"${found.version}","discovery":${found.itemJson}}`);
  }

  const asked = url.searchParams.get("v");
  if (asked !== null && !isVersion(asked)) return null;
  const version = asked ?? (await store.get(slug))?.version;
  const body = version === undefined ? null : await store.picture(slug, version);
  if (!body) return null;
  return new Response(body, {
    headers: {
      "Content-Type": "image/jpeg",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": asked === null ? "no-cache" : "public, max-age=31536000, immutable",
    },
  });
}
