import { range, type Engine, type Text } from "./types.ts";

// Put items in order, or into the right bin, then check.
type Item = { readonly icon: string; readonly name: Text; readonly note: Text };
export type ArrangeConfig =
  | { readonly mode: "order"; readonly first: Text; readonly last: Text; readonly items: readonly Item[] }
  | { readonly mode: "bins"; readonly bins: readonly Text[]; readonly items: readonly (Item & { readonly bin: number })[] };
// slots[i] is the item in place i (order) or the bin of item i (bins); null is empty.
export type ArrangeInput = { readonly slots: readonly (number | null)[]; readonly checks: number };
export type ArrangeReading = { readonly right: number; readonly total: number; readonly checks: number };
export type ArrangeGoal =
  | { readonly kind: "right"; readonly count: number }
  | { readonly kind: "all"; readonly maxChecks?: number };

// How many cards must lie in place before the reader may press Check.
export const ARRANGE_MIN = 3;

const answers = (config: ArrangeConfig) =>
  config.mode === "order" ? config.items.map((_, i) => i) : config.items.map((item) => item.bin);

export const arrangeEngine: Engine<ArrangeConfig, ArrangeInput, ArrangeReading, ArrangeGoal> = {
  start: (config) => ({ slots: config.items.map(() => null), checks: 0 }),
  *inputs(config) {
    const right = answers(config);
    for (const checks of range(0, 5))
      for (const count of range(0, right.length))
        yield { slots: right.map((slot, i) => (i < count ? slot : null)), checks };
  },
  read: (config, { slots, checks }) => ({
    right: answers(config).filter((slot, i) => slot === slots[i]).length,
    total: config.items.length,
    checks,
  }),
  // Nothing counts until the reader presses Check.
  met: (goal, r) =>
    r.checks > 0 && (goal.kind === "right" ? r.right >= goal.count : r.right === r.total && r.checks <= (goal.maxChecks ?? Infinity)),
  issues(config) {
    const { length } = config.items;
    return [
      ...(length >= 3 && length <= 6 ? [] : ["needs 3 to 6 items"]),
      ...(config.mode === "order" || config.items.every((item) => config.bins[item.bin] !== undefined) ? [] : ["an item has no bin"]),
    ];
  },
};
