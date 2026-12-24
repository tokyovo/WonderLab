import { range, type Engine, type Text } from "./types.ts";

// Heat or cool a box of jiggling particles and watch it change state.
export type ParticlesConfig = {
  // The drawing behind the lab. Without one the lab keeps its plain picture.
  readonly place?: "star" | "loaf" | "leaf" | "waterbear" | "popcorn";
  readonly control: { readonly name: Text; readonly unit: string; readonly min: number; readonly max: number; readonly step: number; readonly start: number };
  // In rising order. Each stage begins at its own value; the first at control.min.
  readonly stages: readonly { readonly from: number; readonly name: Text; readonly look: "packed" | "loose" | "spread" | "burst"; readonly color: string }[];
};
export type ParticlesInput = { readonly value: number };
export type ParticlesReading = { readonly value: number; readonly stage: number };
export type ParticlesGoal =
  | { readonly kind: "stage"; readonly index: number }
  | { readonly kind: "between"; readonly from: number; readonly to: number };

export const particlesEngine: Engine<ParticlesConfig, ParticlesInput, ParticlesReading, ParticlesGoal> = {
  start: (config) => ({ value: config.control.start }),
  *inputs(config) {
    for (const value of range(config.control.min, config.control.max, config.control.step)) yield { value };
  },
  read: (config, { value }) => ({ value, stage: config.stages.filter((stage) => value >= stage.from).length - 1 }),
  met: (goal, r) => (goal.kind === "stage" ? r.stage === goal.index : r.value >= goal.from && r.value <= goal.to),
  issues(config) {
    const starts = config.stages.map((stage) => stage.from);
    return [
      ...(starts[0] === config.control.min ? [] : ["the first stage must start at control.min"]),
      ...(starts.every((from, i) => i === 0 || from > (starts[i - 1] ?? from)) ? [] : ["stages must rise"]),
    ];
  },
};
