import { createHash } from "node:crypto";
import { discoveryCard, parseDiscovery, type Discovery } from "@wonderlab/shared";
import { coverKey, listKey, pictureKey } from "../src/discoveries.ts";

export type SeedItem = { readonly item: Discovery; readonly version: string };

const shortHash = (...parts: readonly (string | Buffer)[]): string =>
  parts.reduce((hash, part) => hash.update(part), createHash("sha256")).digest("hex").slice(0, 16);

// The version changes when a byte of the item or of its picture does.
export function readDiscovery(slug: string, json: Buffer, picture: Buffer): SeedItem {
  const parsed = parseDiscovery(JSON.parse(json.toString("utf8")), slug);
  if (!parsed.ok) throw new Error(parsed.errors.map((error) => `${error.path}: ${error.message}`).join("\n"));
  if (parsed.value.slug !== slug) throw new Error(`${slug}.json holds ${parsed.value.slug}`);
  if (picture[0] !== 0xff || picture[1] !== 0xd8) throw new Error(`${slug}.jpg is not a JPEG`);
  const version = shortHash(json, picture);
  return { item: parsed.value, version };
}

// One from each category in turn, so the first page shows a bit of everything.
export function inTurns(items: readonly SeedItem[]): SeedItem[] {
  const turns = new Map<string, number>();
  return items
    .map((each) => {
      const turn = turns.get(each.item.category) ?? 0;
      turns.set(each.item.category, turn + 1);
      return { each, turn };
    })
    .sort((a, b) => a.turn - b.turn)
    .map(({ each }) => each);
}

export type Upload = { readonly key: string; readonly file: string };

// Every picture, and a cover for each card that says it has one.
export function uploads(items: readonly SeedItem[], pictureFile: (slug: string) => string, coverFile: (slug: string) => string): { readonly pictures: readonly Upload[]; readonly covers: readonly Upload[] } {
  return {
    pictures: items.map(({ item, version }) => ({ key: pictureKey(item.slug, version), file: pictureFile(item.slug) })),
    covers: items.filter(({ item }) => discoveryCard(item).cover).map(({ item, version }) => ({ key: coverKey(item.slug, version), file: coverFile(item.slug) })),
  };
}

// The list as the app gets it. Its tag comes from all of it, so phones that hold
// an older one hear of any change, such as a new field on the cards.
export function discoveryList(items: readonly SeedItem[]): { readonly tag: string; readonly key: string; readonly json: string } {
  const json = JSON.stringify({ discoveries: items.map(({ item, version }) => ({ version, card: discoveryCard(item) })) });
  const tag = shortHash(json);
  return { tag, key: listKey(tag), json };
}

// D1 refuses a longer statement. An item is about 20,000 bytes.
const MAX_STATEMENT_BYTES = 100_000;

const quote = (value: string): string => `'${value.replaceAll("'", "''")}'`;

export function discoverySql(items: readonly SeedItem[]): string {
  const rows = items.map(({ item, version }, order) => {
    const row = `INSERT INTO discoveries (slug, sort_order, version, card_json, item_json) VALUES (${[quote(item.slug), order, quote(version), quote(JSON.stringify(discoveryCard(item))), quote(JSON.stringify(item))].join(", ")});`;
    if (Buffer.byteLength(row) > MAX_STATEMENT_BYTES) throw new Error(`${item.slug} is too long for D1`);
    return row;
  });
  return `${["DELETE FROM discoveries;", ...rows, `INSERT OR REPLACE INTO discovery_list (id, tag) VALUES (1, ${quote(discoveryList(items).tag)});`].join("\n")}\n`;
}
