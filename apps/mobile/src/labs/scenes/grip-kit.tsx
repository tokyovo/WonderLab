// Small helpers that the grips of every scene share.
import type { Text } from "@wonderlab/shared";
import { G, Path } from "react-native-svg";
import type { Point } from "./gestures.ts";
import type { Hand, Zone } from "./hands.tsx";
import { Piece } from "./paint.tsx";

export const [UP, DOWN, LEFT, RIGHT] = [{ x: 0, y: -1 }, { x: 0, y: 1 }, { x: -1, y: 0 }, { x: 1, y: 0 }];
export const near = (p: Point, at: Point, reach: number) => Math.hypot(p.x - at.x, p.y - at.y) <= reach;
export const by = (at: Point, x: number, y: number): Point => ({ x: at.x + x, y: at.y + y });
// Around `at` once, for the hint.
export const circle = (centre: Point, r: number): readonly Point[] => [0, 60, 120, 180, 240, 300, 360].map((d) => ({ x: centre.x + r * Math.cos((d * Math.PI) / 180), y: centre.y + r * Math.sin((d * Math.PI) / 180) }));
export const bit = (p: Point, from: Point) => Math.hypot(p.x - from.x, p.y - from.y);
// Where `p` lands when the drawing around `centre` turns clockwise.
export const turned = (p: Point, centre: Point, degrees: number): Point => {
  const a = (degrees * Math.PI) / 180;
  const [x, y] = [p.x - centre.x, p.y - centre.y];
  return { x: centre.x + x * Math.cos(a) - y * Math.sin(a), y: centre.y + x * Math.sin(a) + y * Math.cos(a) };
};

const pebbles = "M-14 6 l5 -9 l9 -1 l4 7 l-5 7 l-10 0 Z M4 8 l3 -8 l8 0 l4 7 l-5 6 Z M-3 -7 l4 -8 l8 1 l2 7 l-6 4 Z";
export const Pebbles = ({ at, less }: { at: Point; less?: boolean }) => (
  <Piece x={at.x - 30} y={at.y - 30} w={60} h={60}>
    <G transform={`translate(${at.x} ${at.y - 6}) scale(1.35)`}><Path d={pebbles} fill={less ? "none" : "#B98B7F"} stroke={less ? "#F0D3C6" : "#3D2A33"} strokeWidth={2} strokeLinejoin="round" {...(less ? { strokeDasharray: "3 3" } : {})} /></G>
  </Piece>
);
// Held down, a heap adds one stop after another.
export const heap = (hand: Hand, id: string, slider: number, more: boolean, at: Point, ms: number, say: Text): Zone => ({
  id, quiet: !more, sliders: [slider], at: by(at, 0, 24), sign: more ? ("plus" as const) : ("minus" as const), demo: [by(at, 0, 24)], say,
  hit: (p: Point) => near(p, by(at, 0, 10), 44), grab: () => hand.keep(ms, () => void hand.step(slider, more ? 1 : -1)),
});
