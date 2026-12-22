import { range, type Engine, type Text } from "./types.ts";

// Load cargo onto a raft and see how deep it sits.
export type FloatConfig = {
  readonly liquid: { readonly name: Text; readonly kgPerM3: number };
  readonly materials: readonly { readonly name: Text; readonly kgPerM3: number; readonly color: string }[];
  readonly cargo: { readonly name: Text; readonly icon: string; readonly kg: number };
  readonly start: FloatInput;
};
export type FloatInput = { readonly material: number; readonly cubicMetres: number; readonly cargo: number };
export type FloatReading = FloatInput & { readonly share: number; readonly sunk: boolean };
export type FloatGoal =
  | { readonly kind: "sink"; readonly material?: number }
  | { readonly kind: "carry"; readonly count: number; readonly material?: number; readonly maxCubicMetres?: number };

export const FLOAT_LIMITS = { cubicMetres: 6, cargo: 14 } as const;

export const floatEngine: Engine<FloatConfig, FloatInput, FloatReading, FloatGoal> = {
  start: (config) => config.start,
  *inputs(config) {
    for (const material of range(0, config.materials.length - 1))
      for (const cubicMetres of range(1, FLOAT_LIMITS.cubicMetres))
        for (const cargo of range(0, FLOAT_LIMITS.cargo)) yield { material, cubicMetres, cargo };
  },
  read(config, input) {
    const block = input.cubicMetres * (config.materials[input.material]?.kgPerM3 ?? 0);
    const share = (block + input.cargo * config.cargo.kg) / (input.cubicMetres * config.liquid.kgPerM3);
    return { ...input, share, sunk: share > 1 };
  },
  met(goal, r) {
    if (goal.material !== undefined && goal.material !== r.material) return false;
    if (goal.kind === "sink") return r.sunk;
    return !r.sunk && r.cargo >= goal.count && r.cubicMetres <= (goal.maxCubicMetres ?? Infinity);
  },
  issues: (config) => (config.materials.length < 1 ? ["needs a material"] : []),
};
