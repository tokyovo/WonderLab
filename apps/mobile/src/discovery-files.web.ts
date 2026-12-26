// The browser preview has no files, so the same names go into the browser's own
// cache. The app on a phone never loads this.
import type { DiscoveryFiles } from "./discovery-library.ts";

function filesIn(folder: string): DiscoveryFiles {
  const open = () => caches.open(folder);
  const find = async (name: string) => (await open()).match(`/${name}`);
  return {
    async all() {
      const cache = await open();
      return Promise.all(
        (await cache.keys()).map(async (request) => ({
          name: new URL(request.url).pathname.slice(1),
          size: (await (await cache.match(request))?.blob())?.size ?? 0,
        })),
      );
    },
    size: async (name) => (await (await find(name))?.blob())?.size ?? null,
    read: async (name) => (await find(name))?.text() ?? null,
    write: async (name, data) => (await open()).put(`/${name}`, new Response(data)),
    remove: async (name) => void (await (await open()).delete(`/${name}`)),
    async address(name) {
      const found = await find(name);
      if (!found) throw new Error(`No ${name}`);
      return URL.createObjectURL(await found.blob());
    },
  };
}

export const discoveryFiles = filesIn("discoveries");
export const coverFiles = filesIn("discovery-covers");
