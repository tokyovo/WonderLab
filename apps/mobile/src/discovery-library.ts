// Discoveries live on our server. This keeps the list and every one that was
// opened in files on the phone, so they open at once and without the internet.
// Each file stands alone: one that is cut short or makes no sense counts as not
// saved, and harms no other.
import { isTopicSlug, parseDiscovery, parseDiscoveryCard, type Discovery, type DiscoveryCard } from "@wonderlab/shared";
import { ask, type Server } from "./api.ts";
import { asRecord, parseJson } from "./json.ts";

export type DiscoveryFiles = {
  all(): Promise<readonly { readonly name: string; readonly size: number }[]>;
  // Null when there is no such file.
  size(name: string): Promise<number | null>;
  read(name: string): Promise<string | null>;
  write(name: string, data: string | Uint8Array<ArrayBuffer>): Promise<void>;
  remove(name: string): Promise<void>;
  // An address an Image can show.
  address(name: string): Promise<string>;
};

export type ListedDiscovery = DiscoveryCard & { readonly version: string };

export type LibraryState = {
  // Null until the phone or the server has given one.
  readonly list: readonly ListedDiscovery[] | null;
  // How the last try went. It stays while the next one is under way.
  readonly server: "unknown" | "reached" | "unreachable";
  readonly asking: boolean;
  readonly saved: ReadonlySet<string>;
  // Every one that was ever opened on this phone, also when it had to make room.
  readonly opened: ReadonlySet<string>;
};

export type OpenedDiscovery =
  | { readonly kind: "loading" }
  | { readonly kind: "ready"; readonly version: string; readonly discovery: Discovery; readonly picture: string | null }
  | { readonly kind: "unreachable" }
  | { readonly kind: "missing" };

export type DiscoveryLibrary = {
  getState(): LibraryState;
  subscribe(listener: () => void): () => void;
  // Asks for the list unless it came moments ago.
  refresh(): Promise<void>;
  // Shows a saved copy at once, then whatever is newer. Never rejects.
  open(slug: string, show: (opened: OpenedDiscovery) => void): Promise<void>;
  // What a card may show: the photo of a saved one, when it is on the phone.
  // Null for our drawings too, because those give the guess away.
  photo(slug: string): Promise<string | null>;
};

// No slug has an underscore, so these can't meet an item's files.
const LIST = "_list.json";
const OPENED = "_opened.json";
const itemFile = (slug: string) => `${slug}.json`;
const pictureFile = (slug: string, version: string) => `${slug}.${version}.jpg`;
const slugOf = (name: string) => name.split(".")[0] ?? "";

// About 90 items with their pictures. Android backs these files up together with
// each child's badges and stops at 25 MB for the whole app, so stay well below.
export const MAX_BYTES = 12_000_000;
const FRESH_MS = 60_000;
// Pictures, and a list of about 900 cards, on a slow connection.
const LONG_TIMEOUT_MS = 30_000;

type Item = { readonly version: string; readonly discovery: Discovery };
// `picture` is the size of its whole file, or null until that is on the phone.
type SavedItem = Item & { readonly picture: number | null };

const isVersion = (value: unknown): value is string => typeof value === "string" && /^[\w-]+$/.test(value);

function parseItem(value: unknown, slug: string): Item | null {
  const { version, discovery } = asRecord(value);
  const parsed = parseDiscovery(discovery);
  return isVersion(version) && parsed.ok && parsed.value.slug === slug ? { version, discovery: parsed.value } : null;
}

// A newer server may send a card this version can't read. The others still show.
// `whole` is false then, so the list is asked for again after an update.
function parseList(value: unknown): { readonly list: readonly ListedDiscovery[]; readonly whole: boolean } | null {
  const { discoveries } = asRecord(value);
  if (!Array.isArray(discoveries)) return null;
  const list = discoveries.flatMap((entry: unknown) => {
    const { version, card } = asRecord(entry);
    const parsed = parseDiscoveryCard(card);
    return isVersion(version) && parsed.ok ? [{ ...parsed.value, version }] : [];
  });
  return { list, whole: list.length === discoveries.length };
}

const isJpeg = (bytes: Uint8Array) => bytes[0] === 0xff && bytes[1] === 0xd8;

export function createDiscoveryLibrary({ files, server, maxBytes = MAX_BYTES, now = Date.now }: {
  files: DiscoveryFiles;
  server: Server;
  maxBytes?: number;
  now?: () => number;
}): DiscoveryLibrary {
  let state: LibraryState = { list: null, server: "unknown", asking: false, saved: new Set(), opened: new Set() };
  let tag: string | null = null;
  // Oldest first.
  let opened: readonly string[] = [];
  let reachedAt = -Infinity;
  let asking: Promise<void> | null = null;
  let started: Promise<void> | null = null;
  let lastWrite: Promise<unknown> = Promise.resolve();
  const listeners = new Set<() => void>();

  function set(next: Partial<LibraryState>) {
    state = { ...state, ...next };
    listeners.forEach((listener) => listener());
  }

  // Changes to the files wait for each other. A full phone saves nothing, and
  // the reader still gets what the server sent.
  function inTurn<T>(change: () => Promise<T>): Promise<T | null> {
    const done = lastWrite.then(change).catch(() => null);
    lastWrite = done;
    return done;
  }

  const readFile = async (name: string) => parseJson(await files.read(name).catch(() => null));

  function start(): Promise<void> {
    return (started ??= (async () => {
      const [list, order, all] = await Promise.all([readFile(LIST), readFile(OPENED), files.all().catch(() => [])]);
      const parsed = parseList(list);
      const sent = asRecord(list).tag;
      tag = parsed?.whole && typeof sent === "string" ? sent : null;
      opened = Array.isArray(order) ? order.filter((slug): slug is string => typeof slug === "string") : [];
      const saved = all.flatMap(({ name }) => (name === itemFile(slugOf(name)) && isTopicSlug(slugOf(name)) ? [slugOf(name)] : []));
      set({ list: parsed?.list ?? null, saved: new Set(saved), opened: new Set([...opened, ...saved]) });
    })());
  }

  async function askForList(): Promise<void> {
    set({ asking: true });
    try {
      await ask(
        { ...server, timeoutMs: LONG_TIMEOUT_MS },
        "/discoveries",
        async (response) => {
          if (response.status === 304 && state.list) return;
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          const body = asRecord(await response.json());
          const parsed = parseList(body);
          if (!parsed) throw new Error("The server sent something else");
          const sent = parsed.whole ? response.headers.get("etag") : null;
          tag = sent;
          set({ list: parsed.list });
          void inTurn(() => files.write(LIST, JSON.stringify({ tag: sent, discoveries: body.discoveries })));
        },
        tag === null ? {} : { "if-none-match": tag },
      );
      reachedAt = now();
      set({ server: "reached", asking: false });
    } catch {
      set({ server: "unreachable", asking: false });
    }
  }

  async function refresh(): Promise<void> {
    await start();
    if (now() - reachedAt < FRESH_MS) return;
    await (asking ??= askForList().finally(() => (asking = null)));
  }

  async function readSaved(slug: string): Promise<{ readonly item: Item; readonly picture: string | null } | null> {
    const value = await readFile(itemFile(slug));
    const item = parseItem(value, slug);
    if (!item) return null;
    const name = pictureFile(slug, item.version);
    const size = await files.size(name).catch(() => null);
    const whole = size !== null && size === asRecord(value).picture;
    return { item, picture: whole ? await files.address(name).catch(() => null) : null };
  }

  function forget(slug: string): Promise<unknown> {
    return inTurn(async () => {
      for (const { name } of await files.all()) if (slugOf(name) === slug) await files.remove(name);
      set({ saved: new Set([...state.saved].filter((each) => each !== slug)) });
    });
  }

  function markOpened(slug: string): Promise<unknown> {
    opened = [...opened.filter((each) => each !== slug), slug];
    set({ opened: new Set([...state.opened, slug]) });
    return inTurn(() => files.write(OPENED, JSON.stringify(opened)));
  }

  function saveItem(item: SavedItem): Promise<unknown> {
    const { slug } = item.discovery;
    return inTurn(async () => {
      await files.write(itemFile(slug), JSON.stringify(item));
      set({ saved: new Set([...state.saved, slug]) });
      await tidy(slug, item.version);
    });
  }

  // Drops the pictures of older versions, then whole items from the one opened
  // longest ago until the rest fits.
  async function tidy(current: string, version: string): Promise<void> {
    const sizes = new Map<string, number>();
    for (const { name, size } of await files.all()) {
      const slug = slugOf(name);
      if (slug.startsWith("_")) continue;
      if (slug === current && name.endsWith(".jpg") && name !== pictureFile(slug, version)) await files.remove(name);
      else sizes.set(slug, (sizes.get(slug) ?? 0) + size);
    }
    let total = [...sizes.values()].reduce((sum, size) => sum + size, 0);
    const oldestFirst = [...sizes.keys()].filter((slug) => slug !== current).sort((a, b) => opened.indexOf(a) - opened.indexOf(b));
    for (const slug of oldestFirst) {
      if (total <= maxBytes) return;
      for (const { name } of await files.all()) if (slugOf(name) === slug) await files.remove(name);
      total -= sizes.get(slug) ?? 0;
      set({ saved: new Set([...state.saved].filter((each) => each !== slug)) });
    }
  }

  // Null when the server has no such item.
  const askForItem = (slug: string) =>
    ask(server, `/discoveries/${slug}`, async (response) => {
      if (response.status === 404) return null;
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const item = parseItem(await response.json(), slug);
      if (!item) throw new Error("The server sent something else");
      return item;
    });

  // The picture's address, from the phone when it could be saved there.
  async function fetchPicture(item: Item): Promise<string | null> {
    const { slug } = item.discovery;
    const path = `/discoveries/${slug}/picture?v=${item.version}`;
    const bytes = await ask({ ...server, timeoutMs: LONG_TIMEOUT_MS }, path, async (response) => (response.ok ? new Uint8Array(await response.arrayBuffer()) : null)).catch(() => null);
    if (!bytes || !isJpeg(bytes)) return null;
    const name = pictureFile(slug, item.version);
    const saved = await inTurn(async () => {
      await files.write(name, bytes);
      return files.address(name);
    });
    if (saved === null) return `${server.baseUrl}${path}`;
    await saveItem({ ...item, picture: bytes.length });
    return saved;
  }

  async function open(slug: string, show: (opened: OpenedDiscovery) => void): Promise<void> {
    await start();
    const saved = await readSaved(slug);
    let item: Item | null = saved?.item ?? null;
    if (saved) {
      show({ kind: "ready", ...saved.item, picture: saved.picture });
      void markOpened(slug);
      await refresh();
      if (state.server === "unreachable") return;
    } else {
      // For the cards of related Discoveries.
      void refresh();
    }
    const current = state.list?.find((card) => card.slug === slug)?.version;
    if (!item || item.version !== current) {
      try {
        item = await askForItem(slug);
      } catch {
        if (!saved && state.saved.has(slug)) await forget(slug);
        if (!saved) show({ kind: "unreachable" });
        return;
      }
      if (!item) {
        // Someone reading a copy that was taken down may finish it.
        await forget(slug);
        if (!saved) show({ kind: "missing" });
        return;
      }
      if (item.version !== saved?.item.version) {
        show({ kind: "ready", ...item, picture: null });
        await markOpened(slug);
        await saveItem({ ...item, picture: null });
      }
    }
    if (saved?.picture && saved.item.version === item.version) return;
    const picture = await fetchPicture(item);
    if (picture !== null) show({ kind: "ready", ...item, picture });
  }

  async function photo(slug: string): Promise<string | null> {
    await start();
    const saved = await readSaved(slug);
    return saved?.item.discovery.picture.kind === "photo" ? saved.picture : null;
  }

  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    refresh,
    open,
    photo,
  };
}
