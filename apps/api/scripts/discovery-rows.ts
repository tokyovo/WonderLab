import { createHash } from "node:crypto";
import { discoveryCard, parseDiscovery, type Discovery } from "@wonderlab/shared";

export type SeedItem = { readonly item: Discovery; readonly version: string };

// The version changes when a byte of the item or of its picture does.
export function readDiscovery(slug: string, json: Buffer, picture: Buffer): SeedItem {
  const parsed = parseDiscovery(JSON.parse(json.toString("utf8")), slug);
  if (!parsed.ok) throw new Error(parsed.errors.map((error) => `${error.path}: ${error.message}`).join("\n"));
  if (parsed.value.slug !== slug) throw new Error(`${slug}.json holds ${parsed.value.slug}`);
  if (picture[0] !== 0xff || picture[1] !== 0xd8) throw new Error(`${slug}.jpg is not a JPEG`);
  const version = createHash("sha256").update(json).update(picture).digest("hex").slice(0, 16);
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

const quote = (value: string): string => `'${value.replaceAll("'", "''")}'`;

export function discoverySql(items: readonly SeedItem[]): string {
  const rows = items.map(
    ({ item, version }, order) =>
      `INSERT INTO discoveries (slug, sort_order, version, card_json, item_json) VALUES (${[quote(item.slug), order, quote(version), quote(JSON.stringify(discoveryCard(item))), quote(JSON.stringify(item))].join(", ")});`,
  );
  return `${["DELETE FROM discoveries;", ...rows].join("\n")}\n`;
}
