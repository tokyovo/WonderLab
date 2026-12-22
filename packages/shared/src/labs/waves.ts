import { range, type Engine, type Text } from "./types.ts";

// Change how fast and how strong a wave is, and match things in the real world.
export type WavesConfig = {
  readonly medium: "sound" | "light" | "water" | "ground";
  readonly rate: { readonly name: Text; readonly unit: string; readonly min: number; readonly max: number; readonly step: number; readonly start: number };
  readonly strength: { readonly name: Text; readonly start: number };
  readonly landmarks: readonly { readonly from: number; readonly to: number; readonly icon: string; readonly name: Text }[];
};
export type WavesInput = { readonly rate: number; readonly strength: number };
export type WavesReading = WavesInput & { readonly landmark: number };
export type WavesGoal =
  | { readonly kind: "landmark"; readonly index: number; readonly minStrength?: number; readonly maxStrength?: number }
  | { readonly kind: "strength"; readonly atLeast: number };

export const WAVE_STRENGTH = { min: 1, max: 5 } as const;

export const wavesEngine: Engine<WavesConfig, WavesInput, WavesReading, WavesGoal> = {
  start: (config) => ({ rate: config.rate.start, strength: config.strength.start }),
  *inputs(config) {
    for (const rate of range(config.rate.min, config.rate.max, config.rate.step))
      for (const strength of range(WAVE_STRENGTH.min, WAVE_STRENGTH.max)) yield { rate, strength };
  },
  read: (config, input) => ({
    ...input,
    landmark: config.landmarks.findIndex((mark) => input.rate >= mark.from && input.rate <= mark.to),
  }),
  met(goal, r) {
    if (goal.kind === "strength") return r.strength >= goal.atLeast;
    return (
      r.landmark === goal.index &&
      r.strength >= (goal.minStrength ?? WAVE_STRENGTH.min) &&
      r.strength <= (goal.maxStrength ?? WAVE_STRENGTH.max)
    );
  },
  issues: (config) => (config.landmarks.length < 2 ? ["needs at least 2 landmarks"] : []),
};
