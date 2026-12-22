import { range, type Engine, type Text } from "./types.ts";

// Zoom through sizes, distances or times on a powers-of-ten line.
export type ScaleConfig = {
  readonly measure: "metres" | "years" | "seconds";
  readonly startPower: number;
  readonly objects: readonly { readonly icon: string; readonly name: Text; readonly power: number; readonly note: Text }[];
};
export type ScaleInput = { readonly power: number };
export type ScaleReading = { readonly power: number; readonly nearest: number; readonly close: boolean };
export type ScaleGoal = { readonly kind: "find"; readonly index: number };

export const SCALE_STEP = 0.25;
export function scaleRange(config: ScaleConfig): { readonly min: number; readonly max: number } {
  const powers = [config.startPower, ...config.objects.map((object) => object.power)];
  return { min: Math.floor(Math.min(...powers)) - 1, max: Math.ceil(Math.max(...powers)) + 1 };
}

export const scaleEngine: Engine<ScaleConfig, ScaleInput, ScaleReading, ScaleGoal> = {
  start: (config) => ({ power: config.startPower }),
  *inputs(config) {
    const { min, max } = scaleRange(config);
    for (const power of range(min, max, SCALE_STEP)) yield { power };
  },
  read(config, { power }) {
    const gaps = config.objects.map((object) => Math.abs(object.power - power));
    const smallest = Math.min(...gaps);
    return { power, nearest: gaps.indexOf(smallest), close: smallest <= SCALE_STEP };
  },
  met: (goal, r) => r.close && r.nearest === goal.index,
  issues(config) {
    const powers = config.objects.map((object) => object.power).sort((a, b) => a - b);
    const tight = powers.some((power, i) => i > 0 && power - (powers[i - 1] ?? 0) < SCALE_STEP * 2);
    return [
      ...(powers.length >= 4 && powers.length <= 9 ? [] : ["needs 4 to 9 objects"]),
      ...(tight ? ["objects must be at least half a power apart"] : []),
    ];
  },
};
