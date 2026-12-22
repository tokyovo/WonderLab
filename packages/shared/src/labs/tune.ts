import { range, type Engine, type Text } from "./types.ts";

// Up to three sliders feed one formula; the scene shows the result.
// Each scene is one drawing in apps/mobile/src/labs/scenes.
export const TUNE_SCENES = [
  // Sky and space
  "wing", "sky", "meteor", "blackhole", "rings", "storm", "mars", "twinkle", "lightning", "planet", "typhoon",
  // Land and water
  "ocean", "river", "islands", "lake", "terraces", "canal", "volcano", "mountain", "tunnel",
  // Made by people
  "bridge", "pyramid", "puppet", "magnet",
  // Animals and bodies
  "bee", "gecko", "joint", "hair", "brain", "memory", "sleep", "heart", "muscle", "eye",
  // Plain fallbacks. Prefer a scene above.
  "valley", "pressure", "light", "cutaway", "balance", "flow", "body",
] as const;
export type TuneScene = (typeof TUNE_SCENES)[number];
export type TuneConfig = {
  readonly scene: TuneScene;
  readonly icon: string;
  readonly sliders: readonly {
    readonly name: Text;
    readonly icon: string;
    readonly unit: string;
    readonly min: number;
    readonly max: number;
    readonly step: number;
    readonly start: number;
  }[];
  // sum: base + each value times its factor. product: base times each value to its power.
  readonly formula: { readonly kind: "sum" | "product"; readonly base: number; readonly factors: readonly number[] };
  readonly output: { readonly name: Text; readonly unit: string; readonly digits: number };
  // In rising order; the last band has no upper edge.
  readonly bands: readonly { readonly below: number | null; readonly name: Text; readonly mood: "low" | "good" | "high" }[];
};
export type TuneInput = { readonly values: readonly number[] };
export type TuneReading = { readonly values: readonly number[]; readonly output: number; readonly band: number };
export type TuneGoal = {
  readonly kind: "band";
  readonly index: number;
  // Win only with these sliders inside their limits.
  readonly where?: readonly { readonly slider: number; readonly min?: number; readonly max?: number }[];
};

export const tuneEngine: Engine<TuneConfig, TuneInput, TuneReading, TuneGoal> = {
  start: (config) => ({ values: config.sliders.map((slider) => slider.start) }),
  *inputs(config) {
    let combos: number[][] = [[]];
    for (const s of config.sliders)
      combos = combos.flatMap((head) => [...range(s.min, s.max, s.step)].map((value) => [...head, value]));
    for (const values of combos) yield { values };
  },
  read(config, { values }) {
    const { kind, base, factors } = config.formula;
    const output = values.reduce(
      (total, value, i) => (kind === "sum" ? total + value * (factors[i] ?? 0) : total * value ** (factors[i] ?? 0)),
      base,
    );
    return { values, output, band: config.bands.findIndex((band) => band.below === null || output < band.below) };
  },
  met: (goal, r) =>
    r.band === goal.index &&
    (goal.where ?? []).every(({ slider, min = -Infinity, max = Infinity }) => {
      const value = r.values[slider];
      return value !== undefined && value >= min && value <= max;
    }),
  issues(config) {
    const { sliders, formula, bands } = config;
    const steps = sliders.map((s) => (s.max - s.min) / s.step + 1);
    return [
      ...(sliders.length >= 1 && sliders.length <= 3 ? [] : ["needs 1 to 3 sliders"]),
      ...(formula.factors.length === sliders.length ? [] : ["needs one factor per slider"]),
      ...(steps.every((n) => n >= 3 && n <= 41) ? [] : ["each slider needs 3 to 41 stops"]),
      ...(bands.findIndex((band) => band.below === null) === bands.length - 1 ? [] : ["only the last band is open"]),
    ];
  },
};
