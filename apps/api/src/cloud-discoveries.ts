import { pictureKey, type DiscoveryStore, type StoredCard, type StoredDiscovery } from "./discoveries.ts";

export function cloudDiscoveries(db: D1Database, pictures: R2Bucket): DiscoveryStore {
  return {
    async listTag() {
      return (await db.prepare("SELECT tag FROM discovery_list").first<{ tag: string }>())?.tag ?? null;
    },
    async cards() {
      const { results } = await db.prepare("SELECT slug, version, card_json AS cardJson FROM discoveries ORDER BY sort_order").all<StoredCard>();
      return results;
    },
    get: (slug) => db.prepare("SELECT version, item_json AS itemJson FROM discoveries WHERE slug = ?").bind(slug).first<StoredDiscovery>(),
    async picture(slug, version) {
      return (await pictures.get(pictureKey(slug, version)))?.body ?? null;
    },
  };
}
