// PROTOTYPE. Lab maths, kept apart from drawing so the numbers can be checked.

export const DENSITY = { ice: 917, wood: 600, rock: 2700 } as const;
export type Material = keyof typeof DENSITY;
const SEA = 1025;
const PENGUIN_KG = 30; // A typical emperor penguin.

// Share of the block under water. Above 1 it cannot float.
export function submerged(material: Material, cubicMetres: number, penguins: number): number {
  return (cubicMetres * DENSITY[material] + penguins * PENGUIN_KG) / (cubicMetres * SEA);
}

// Vertical flight only: constant gravity, no air drag.
export type Flight = { h: number; v: number; fuel: number; t: number };
const G = 9.81;
const EXHAUST = 2000;
const ENGINE_N = 400_000;
const dryKg = (engines: number, tanks: number) => 12_000 + engines * 2_000 + tanks * 2_000;
export const newFlight = (tanks: number): Flight => ({ h: 0, v: 0, fuel: tanks * 20_000, t: 0 });
export function liftsOff(engines: number, tanks: number): boolean {
  return engines * ENGINE_N > (dryKg(engines, tanks) + tanks * 20_000) * G;
}
export function stepFlight(f: Flight, engines: number, tanks: number, dt: number): Flight {
  const burning = f.fuel > 0;
  const a = (burning ? (engines * ENGINE_N) / (dryKg(engines, tanks) + f.fuel) : 0) - G;
  const v = f.v + a * dt;
  return {
    h: Math.max(0, f.h + v * dt),
    v,
    fuel: Math.max(0, f.fuel - ((engines * ENGINE_N) / EXHAUST) * dt),
    t: f.t + dt,
  };
}
export function peakKm(engines: number, tanks: number): number {
  if (!liftsOff(engines, tanks)) return 0;
  let f = newFlight(tanks);
  do f = stepFlight(f, engines, tanks, 0.05);
  while (f.v > 0);
  return f.h / 1000;
}

// Angle of the Moon from the Sun, anticlockwise seen from above the north pole.
export type Phase = "new" | "crescent" | "half" | "gibbous" | "full";
export const litShare = (deg: number) => (1 - Math.cos((deg * Math.PI) / 180)) / 2;
export function phaseOf(deg: number): Phase {
  const fromSun = Math.min(deg, 360 - deg);
  if (fromSun < 14) return "new";
  if (fromSun < 78) return "crescent";
  if (fromSun <= 102) return "half";
  if (fromSun <= 166) return "gibbous";
  return "full";
}
