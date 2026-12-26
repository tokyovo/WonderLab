// The small photos on the cards of the Discoveries list. A card asks for its
// own when it comes on the screen, and a few at a time, so a long list costs
// only what is looked at. What came once stays on the phone, in a folder and
// under a limit of its own. When anything fails the card keeps its icon.
import { ask, type Server } from "./api.ts";
import type { DiscoveryFiles, ListedDiscovery } from "./discovery-library.ts";

export type CoverCard = Pick<ListedDiscovery, "slug" | "version" | "cover">;

export type DiscoveryCovers = {
  // An address an Image can show, when the cover is on the phone.
  saved(card: CoverCard): Promise<string | null>;
  // Asks the server, and calls `show` if the cover comes. The function it
  // returns takes the card out of the line again.
  ask(card: CoverCard, show: (address: string) => void): () => void;
  // The phone could not draw it, so the next ask gets it again.
  forget(card: CoverCard): Promise<void>;
};

// What one card has found. The address is null after the phone could not draw it.
export type Shown = { readonly version: string; readonly address: string | null; readonly broke: number } | null;

const brokeBefore = (shown: Shown, version: string) => (shown?.version === version ? shown.broke : 0);

export const coverCame = (shown: Shown, version: string, address: string): Shown => ({ version, address, broke: brokeBefore(shown, version) });
export const coverBroke = (shown: Shown, version: string): Shown => ({ version, address: null, broke: brokeBefore(shown, version) + 1 });

// Whether a card still has to look for its cover. Android may have emptied the
// folder, so it looks once more after a failure. After a second one the file is
// bad, and the card keeps its icon for as long as it is there.
export const stillLooking = (shown: Shown, version: string): boolean =>
  shown?.version !== version || (shown.address === null && shown.broke < 2);

// About 900 covers. They are in the phone's cache folder, which is not backed
// up and which Android may empty.
export const MAX_COVER_BYTES = 10_000_000;
const AT_ONCE = 3;

type Saved = { readonly name: string; readonly size: number };
type Waiting = { readonly card: CoverCard; readonly shows: Set<(address: string) => void>; tries: number };

const keyOf = ({ slug, version }: CoverCard) => `${slug}.${version}`;
// The name holds the size, so a file that was cut short gives itself away.
const nameOf = (key: string, size: number) => `${key}.${size}.jpg`;
const NAME = /^([a-z0-9-]+\.[\w-]+)\.(\d+)\.jpg$/;

const isWholeJpeg = (bytes: Uint8Array) => bytes[0] === 0xff && bytes[1] === 0xd8 && bytes.at(-2) === 0xff && bytes.at(-1) === 0xd9;

export function createDiscoveryCovers({ files, server, maxBytes = MAX_COVER_BYTES }: {
  files: Pick<DiscoveryFiles, "all" | "write" | "remove" | "address">;
  server: Server;
  maxBytes?: number;
}): DiscoveryCovers {
  // The one shown longest ago comes first.
  const onPhone = new Map<string, Saved>();
  const line = new Map<string, Waiting>();
  const running = new Map<string, Waiting>();
  // The server said there is no such cover. It is not asked again until the app restarts.
  const missing = new Set<string>();
  let started: Promise<void> | null = null;

  const remove = (name: string) => files.remove(name).catch(() => undefined);

  function start(): Promise<void> {
    return (started ??= (async () => {
      for (const { name, size } of await files.all().catch(() => [])) {
        const [, key, whole] = name.match(NAME) ?? [];
        if (key && Number(whole) === size && !onPhone.has(key)) onPhone.set(key, { name, size });
        else await remove(name);
      }
    })());
  }

  async function saved(card: CoverCard): Promise<string | null> {
    if (!card.cover) return null;
    await start();
    const key = keyOf(card);
    const found = onPhone.get(key);
    if (!found) return null;
    onPhone.delete(key);
    onPhone.set(key, found);
    return files.address(found.name).catch(() => null);
  }

  async function forget(card: CoverCard): Promise<void> {
    const found = onPhone.get(keyOf(card));
    onPhone.delete(keyOf(card));
    if (found) await remove(found.name);
  }

  // Older versions of this one go first, then those shown longest ago.
  async function tidy(card: CoverCard): Promise<void> {
    const current = keyOf(card);
    // Counted anew each time, because three covers can come at once.
    const total = () => [...onPhone.values()].reduce((sum, { size }) => sum + size, 0);
    const older = [...onPhone.keys()].filter((key) => key !== current && key.startsWith(`${card.slug}.`));
    const others = [...onPhone.keys()].filter((key) => key !== current && !older.includes(key));
    for (const [at, key] of [...older, ...others].entries()) {
      if (at >= older.length && total() <= maxBytes) return;
      const found = onPhone.get(key);
      if (!found) continue;
      onPhone.delete(key);
      await remove(found.name);
    }
  }

  // Null when the server has no such cover. Rejects when it could not be asked.
  async function fetchCover(card: CoverCard): Promise<string | null> {
    // Before anything is written, or reading the folder would take it for a leftover.
    await start();
    const path = `/discoveries/${card.slug}/cover?v=${card.version}`;
    const bytes = await ask(server, path, async (response) => {
      if (response.status === 404) return null;
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return new Uint8Array(await response.arrayBuffer());
    });
    if (!bytes) return null;
    // Such as the sign-in page of a café.
    if (!isWholeJpeg(bytes)) throw new Error("The server sent something else");
    const key = keyOf(card);
    const name = nameOf(key, bytes.length);
    try {
      await files.write(name, bytes);
    } catch {
      // A full phone keeps nothing, and still shows what the server has.
      return `${server.baseUrl}${path}`;
    }
    onPhone.set(key, { name, size: bytes.length });
    await tidy(card);
    return files.address(name);
  }

  function next(): void {
    while (running.size < AT_ONCE) {
      const [waiting] = line.values();
      if (!waiting) return;
      void work(waiting);
    }
  }

  async function work(waiting: Waiting): Promise<void> {
    const key = keyOf(waiting.card);
    line.delete(key);
    running.set(key, waiting);
    try {
      const address = await fetchCover(waiting.card);
      if (address === null) missing.add(key);
      else waiting.shows.forEach((show) => show(address));
    } catch {
      // One more go, behind the others. After that, when the card comes back.
      if (++waiting.tries < 2 && waiting.shows.size > 0) line.set(key, waiting);
    } finally {
      running.delete(key);
      next();
    }
  }

  return {
    saved,
    forget,
    ask(card, show) {
      const key = keyOf(card);
      if (!card.cover || missing.has(key)) return () => undefined;
      const waiting = running.get(key) ?? line.get(key) ?? { card, shows: new Set(), tries: 0 };
      waiting.shows.add(show);
      if (!running.has(key)) line.set(key, waiting);
      next();
      return () => {
        waiting.shows.delete(show);
        if (waiting.shows.size === 0 && line.get(key) === waiting) line.delete(key);
      };
    },
  };
}
