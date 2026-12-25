// Which cards of a list are on the screen. The list tells, and each card
// listens for itself, so scrolling draws no card again but those that come or go.
export type OnScreen = {
  set(slugs: Iterable<string>): void;
  has(slug: string): boolean;
  subscribe(listener: () => void): () => void;
};

export function createOnScreen(): OnScreen {
  let now: ReadonlySet<string> = new Set();
  const listeners = new Set<() => void>();
  return {
    set(slugs) {
      now = new Set(slugs);
      listeners.forEach((listener) => listener());
    },
    has: (slug) => now.has(slug),
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
