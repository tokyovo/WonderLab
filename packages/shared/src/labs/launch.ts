import { range, type Engine } from "./types.ts";

// Pick engines and fuel, then launch straight up. No air drag, constant gravity.
export type LaunchConfig = { readonly gravity: number; readonly payloadKg: number; readonly spaceKm: number };
export type LaunchInput = { readonly engines: number; readonly tanks: number; readonly launched: boolean };
export type LaunchReading = LaunchInput & { readonly liftsOff: boolean; readonly peakKm: number };
export type LaunchGoal =
  | { readonly kind: "liftoff" }
  | { readonly kind: "stuck" }
  | { readonly kind: "reach"; readonly km: number; readonly maxParts?: number };
export type Flight = { readonly h: number; readonly v: number; readonly fuel: number };

export const LAUNCH_LIMITS = { engines: 3, tanks: 4 } as const;
const EXHAUST = 2000;
const THRUST = 400_000;
const TANK_FUEL = 20_000;

const dryKg = (c: LaunchConfig, i: LaunchInput) => c.payloadKg + 2_000 * (i.engines + i.tanks);
export const newFlight = (input: LaunchInput): Flight => ({ h: 0, v: 0, fuel: input.tanks * TANK_FUEL });
export function stepFlight(c: LaunchConfig, i: LaunchInput, f: Flight, dt: number): Flight {
  const push = f.fuel > 0 ? (i.engines * THRUST) / (dryKg(c, i) + f.fuel) : 0;
  const v = f.v + (push - c.gravity) * dt;
  return {
    h: Math.max(0, f.h + v * dt),
    v,
    fuel: Math.max(0, f.fuel - ((i.engines * THRUST) / EXHAUST) * dt),
  };
}

export const launchEngine: Engine<LaunchConfig, LaunchInput, LaunchReading, LaunchGoal> = {
  start: () => ({ engines: 1, tanks: 1, launched: false }),
  *inputs() {
    for (const engines of range(1, LAUNCH_LIMITS.engines))
      for (const tanks of range(1, LAUNCH_LIMITS.tanks))
        for (const launched of [false, true]) yield { engines, tanks, launched };
  },
  read(config, input) {
    const liftsOff = input.engines * THRUST > (dryKg(config, input) + input.tanks * TANK_FUEL) * config.gravity;
    if (!liftsOff || !input.launched) return { ...input, liftsOff, peakKm: 0 };
    let flight = newFlight(input);
    do flight = stepFlight(config, input, flight, 0.05);
    while (flight.v > 0 && flight.h < 2_000_000);
    return { ...input, liftsOff, peakKm: flight.h / 1000 };
  },
  met(goal, r) {
    if (!r.launched) return false;
    if (goal.kind === "liftoff") return r.liftsOff;
    if (goal.kind === "stuck") return !r.liftsOff;
    return r.peakKm >= goal.km && r.engines + r.tanks <= (goal.maxParts ?? Infinity);
  },
  issues: (config) => (config.gravity > 0 ? [] : ["gravity must be above 0"]),
};
