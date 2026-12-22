// The slice of AsyncStorage the app uses. AsyncStorage satisfies it directly;
// the in-memory store backs tests and keeps them free of React Native.
export type KeyValueStore = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
};

export function createMemoryStore(initial: Readonly<Record<string, string>> = {}): KeyValueStore {
  const items = new Map(Object.entries(initial));
  return {
    getItem: async (key) => items.get(key) ?? null,
    setItem: async (key, value) => {
      items.set(key, value);
    },
    removeItem: async (key) => {
      items.delete(key);
    },
  };
}

const OLD_CACHE = "wonderlab.cache.v1:";

// Versions up to 0.4.0 kept copies of server answers. Nothing reads them now.
export async function removeOldCache(store: {
  getAllKeys(): Promise<readonly string[]>;
  removeItem(key: string): Promise<void>;
}): Promise<void> {
  const keys = await store.getAllKeys();
  await Promise.all(keys.filter((key) => key.startsWith(OLD_CACHE)).map((key) => store.removeItem(key)));
}
