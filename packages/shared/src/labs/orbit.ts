import { range, type Engine, type Text } from "./types.ts";

// Drag a body around another. 0 degrees points at the Sun; angles grow
// anticlockwise, seen from above the north pole.
export const ORBIT_VIEWS = ["phase", "tide", "season", "eclipse", "tilt"] as const;
export type OrbitView = (typeof ORBIT_VIEWS)[number];
export type OrbitConfig = {
  readonly view: OrbitView;
  readonly startDeg: number;
  // Named arcs, tested in order. from > to wraps through 0. Used as the status line.
  readonly arcs: readonly { readonly from: number; readonly to: number; readonly name: Text }[];
};
export type OrbitInput = { readonly deg: number };
export type OrbitReading = { readonly deg: number; readonly arc: number; readonly lit: number };
export type OrbitGoal = { readonly kind: "arc"; readonly arcs: readonly number[] };

export const ORBIT_STEP = 5;
const inside = (deg: number, from: number, to: number) =>
  from <= to ? deg >= from && deg <= to : deg >= from || deg <= to;

export const orbitEngine: Engine<OrbitConfig, OrbitInput, OrbitReading, OrbitGoal> = {
  start: (config) => ({ deg: config.startDeg }),
  *inputs() {
    for (const deg of range(0, 360 - ORBIT_STEP, ORBIT_STEP)) yield { deg };
  },
  read: (config, { deg }) => ({
    deg,
    arc: config.arcs.findIndex((arc) => inside(deg, arc.from, arc.to)),
    lit: (1 - Math.cos((deg * Math.PI) / 180)) / 2,
  }),
  met: (goal, r) => goal.arcs.includes(r.arc),
  issues(config) {
    const gaps = [...range(0, 359)].filter((deg) => !config.arcs.some((a) => inside(deg, a.from, a.to)));
    return gaps.length > 0 ? [`no named arc at ${gaps[0]} degrees`] : [];
  },
};
