import { range, type Engine, type Text } from "./types.ts";

// Choose an environment and let generations pass. The best suited kinds take over.
export type GrowArt = "moth-pale" | "moth-dark" | "moth-bright" | "germ-green" | "germ-round" | "germ-spiky" | "germ-rod" | "germ-cube";
export type GrowConfig = {
  // The drawing behind the lab. Without one the lab keeps its plain picture.
  readonly place?: "bark" | "barrel" | "body" | "playroom";
  readonly kinds: readonly { readonly icon: string; readonly name: Text; readonly start: number; readonly color: string; readonly art?: GrowArt }[];
  // growth[i] multiplies kind i each round.
  readonly environments: readonly { readonly icon: string; readonly name: Text; readonly growth: readonly number[] }[];
  readonly rounds: number;
  readonly roundName: Text;
};
export type GrowInput = { readonly environment: number; readonly round: number };
export type GrowReading = GrowInput & { readonly counts: readonly number[]; readonly shares: readonly number[] };
export type GrowGoal =
  | { readonly kind: "share"; readonly of: number; readonly atLeast: number }
  | { readonly kind: "gone"; readonly of: number };

export const growEngine: Engine<GrowConfig, GrowInput, GrowReading, GrowGoal> = {
  start: () => ({ environment: 0, round: 0 }),
  *inputs(config) {
    for (const environment of range(0, config.environments.length - 1))
      for (const round of range(0, config.rounds)) yield { environment, round };
  },
  read(config, input) {
    const growth = config.environments[input.environment]?.growth ?? [];
    // Below half an individual, none are left.
    const counts = config.kinds.map((kind, i) => {
      const count = kind.start * (growth[i] ?? 1) ** input.round;
      return count < 0.5 ? 0 : count;
    });
    const total = counts.reduce((a, b) => a + b, 0);
    return { ...input, counts, shares: counts.map((count) => (total === 0 ? 0 : count / total)) };
  },
  met: (goal, r) => (goal.kind === "gone" ? r.counts[goal.of] === 0 : (r.shares[goal.of] ?? 0) >= goal.atLeast),
  issues: (config) => [
    ...(config.environments.length >= 2 ? [] : ["needs at least 2 environments"]),
    ...(config.environments.every((e) => e.growth.length === config.kinds.length) ? [] : ["needs growth for every kind"]),
  ],
};
