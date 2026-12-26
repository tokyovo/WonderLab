import type { DiscoveryStore, StoredDiscovery } from "./discoveries.ts";

export function cloudDiscoveries(db: D1Database, files: R2Bucket): DiscoveryStore {
  return {
    async listTag() {
      return (await db.prepare("SELECT tag FROM discovery_list").first<{ tag: string }>())?.tag ?? null;
    },
    get: (slug) => db.prepare("SELECT version, item_json AS itemJson FROM discoveries WHERE slug = ?").bind(slug).first<StoredDiscovery>(),
    async file(key) {
      return (await files.get(key))?.body ?? null;
    },
  };
}
