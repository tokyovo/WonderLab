import { range, type Engine, type Text } from "./types.ts";

// Drop ingredients together and see what happens. Order does not matter.
export type MixConfig = {
  // The drawing behind the lab. Without one the lab keeps its plain picture.
  readonly place?: "sky" | "shell" | "brain" | "ice" | "leafcell" | "nightsea" | "stomach";
  readonly vessel: "beaker" | "pot" | "pond" | "cell" | "ground";
  readonly baseColor: string;
  readonly ingredients: readonly { readonly icon: string; readonly name: Text }[];
  readonly results: readonly {
    readonly needs: readonly number[];
    readonly name: Text;
    readonly effect: "bubbles" | "foam" | "glow" | "harden" | "swirl" | "burst" | "calm";
    readonly color: string;
  }[];
  // Shown for a mix with no result of its own.
  readonly otherwise: Text;
};
export type MixInput = { readonly added: readonly number[] };
export type MixReading = { readonly added: readonly number[]; readonly result: number };
export type MixGoal = { readonly kind: "result"; readonly index: number };

export const mixEngine: Engine<MixConfig, MixInput, MixReading, MixGoal> = {
  start: () => ({ added: [] }),
  *inputs(config) {
    for (const mask of range(0, 2 ** config.ingredients.length - 1))
      yield { added: config.ingredients.map((_, i) => i).filter((i) => mask & (1 << i)) };
  },
  read: (config, { added }) => ({
    added,
    result: config.results.findIndex((r) => r.needs.length === added.length && r.needs.every((n) => added.includes(n))),
  }),
  met: (goal, r) => r.result === goal.index,
  issues: (config) =>
    config.ingredients.length < 3 || config.ingredients.length > 6 ? ["needs 3 to 6 ingredients"] : [],
};
