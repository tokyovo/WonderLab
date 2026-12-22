import { memo, type ReactNode } from "react";
import { Animated } from "react-native";
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, RadialGradient, Rect, Stop } from "react-native-svg";
import { INK, Layer, scatter, W, type Motion } from "../kit.tsx";
import { interpolate, sway, type Num } from "../motion.ts";
import type { SceneProps } from "./types.ts";

// Every scene fills a box of W by SCENE_H scene units.
export const SCENE_H = 300;
export type Mood = SceneProps["mood"];
export type Expression = "happy" | "calm" | "sleepy" | "asleep" | "worried" | "shock" | "dizzy";

export const feel = (mood: Mood, low: Expression, good: Expression, high: Expression) => ({ low, good, high })[mood];
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
// The share of one slider. A scene still draws well when its topic has fewer sliders.
export const part = (props: SceneProps, slider: number, missing = 0.5) => props.fractions[slider] ?? missing;

// A drawn piece that moves as a whole around `pivot`. The pivot and the art
// share the scene's own coordinates, so a piece is drawn where it stands.
export function Piece({ x = 0, y = 0, w = W, h = SCENE_H, pivot, children, ...motion }: { x?: number; y?: number; w?: number; h?: number; pivot?: readonly [number, number]; children: ReactNode } & Motion) {
  const origin = pivot ? `${((pivot[0] - x) / w) * 100}% ${((pivot[1] - y) / h) * 100}%` : "50% 50%";
  return (
    <Layer x={x} y={y} w={w} h={h} style={{ transformOrigin: origin }} {...motion}>
      <Svg width="100%" height="100%" viewBox={`${x} ${y} ${w} ${h}`}>
        {children}
      </Svg>
    </Layer>
  );
}

// Rolling ground: a smooth line through evenly spaced heights, closed below.
export function hill(...heights: readonly number[]): string {
  const step = W / (heights.length - 1);
  let d = `M-2 ${SCENE_H + 2} V${heights[0]}`;
  for (let i = 1; i < heights.length; i++) {
    const [a = 0, b = 0] = [heights[i - 1], heights[i]];
    d += ` C${(i - 0.6) * step} ${a} ${(i - 0.4) * step} ${b} ${i * step + (i === heights.length - 1 ? 2 : 0)} ${b}`;
  }
  return `${d} V${SCENE_H + 2} Z`;
}

// Water with a wavy top at `y`. It slides sideways and rises or falls with `dy`.
export function Waves({ y, loop, fill, crest = "#fff", swing = 14, phase = 0, dy, opacity }: { y: number; loop: Num; fill: string; crest?: string; swing?: number; phase?: number; dy?: Num; opacity?: number }) {
  const top = `M-40 ${y} ${"q15 -7 30 0 t30 0 ".repeat(8)}`;
  return (
    <Piece x={-30} y={y - 8} w={W + 60} h={SCENE_H + 8} dx={sway(loop, swing, phase)} dy={dy} opacity={opacity}>
      <Path d={`${top} V${y + SCENE_H} H-40 Z`} fill={fill} />
      <Path d={top} stroke={crest} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} />
    </Piece>
  );
}

// `id` must be unique in the app: the web build shares one id space.
export function Shade({ id, stops, across = false }: { id: string; stops: readonly string[]; across?: boolean }) {
  return (
    <Defs>
      <LinearGradient id={id} x1="0" y1="0" x2={across ? "1" : "0"} y2={across ? "0" : "1"}>
        {stops.map((color, i) => <Stop key={i} offset={`${i / (stops.length - 1)}`} stopColor={color} />)}
      </LinearGradient>
    </Defs>
  );
}

// The furthest layer: a colour wash and whatever never moves.
export const Backdrop = memo(function Backdrop({ id, stops, children, opacity }: { id: string; stops: readonly string[]; children?: ReactNode; opacity?: Num | number }) {
  return (
    <Piece opacity={opacity}>
      <Shade id={id} stops={stops} />
      <Rect width={W} height={SCENE_H} fill={`url(#${id})`} />
      {children}
    </Piece>
  );
});

// Runs from one place to another again and again, `phase` laps ahead.
export function travel(loop: Num, phase: number, from: number, to: number): Num {
  const start = ((phase % 1) + 1) % 1;
  if (start < 0.001) return interpolate(loop, [0, 1], [from, to]);
  const here = lerp(from, to, start);
  return interpolate(loop, [0, 1 - start, 1 - start + 0.0001, 1], [here, to, from, here]);
}

// Fades in and out at the two ends of a `travel` with the same phase.
export function appear(loop: Num, phase: number, peak = 1): Num {
  const at = (s: number) => peak * Math.min(1, Math.min(s, 1 - s) * 6);
  const steps = Array.from({ length: 25 }, (_, i) => i / 24);
  return interpolate(loop, steps, steps.map((s) => at((s + phase) % 1)));
}

// The height of a hop: up from 0 and back again once a lap.
export function hop(loop: Num, height: number, phase = 0): Num {
  const steps = Array.from({ length: 25 }, (_, i) => i / 24);
  return interpolate(loop, steps, steps.map((s) => { const t = (s + phase) % 1; return -4 * height * t * (1 - t); }));
}

export const pulse = (loop: Num, size: number, phase = 0, laps = 1) => Animated.add(1, sway(loop, size, phase, laps));

export function Cloud({ x, y, s = 1, fill = "#fff", opacity = 1 }: { x: number; y: number; s?: number; fill?: string; opacity?: number }) {
  return (
    <Path
      transform={`translate(${x} ${y}) scale(${s})`} fill={fill} opacity={opacity}
      d="M-38 14 C-54 14 -54 -6 -38 -7 C-37 -23 -17 -27 -9 -16 C0 -29 23 -25 23 -9 C40 -12 47 14 30 14 Z"
    />
  );
}

export function Tuft({ x, y, s = 1, fill = "#3F8F4F" }: { x: number; y: number; s?: number; fill?: string }) {
  return <Path transform={`translate(${x} ${y}) scale(${s})`} fill={fill} d="M-9 0 Q-9 -9 -14 -14 Q-5 -11 -4 -3 Q-3 -14 1 -21 Q3 -11 3 -3 Q6 -11 13 -13 Q8 -7 9 0 Z" />;
}

// Eyes, cheeks and a mouth around (x, y). `s` is about half the face's width.
export function Face({ x, y, s = 12, look, ink = INK, blush = "#FF8FA3" }: { x: number; y: number; s?: number; look: Expression; ink?: string; blush?: string }) {
  const line = { stroke: ink, strokeWidth: 0.17, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
  const open = look === "happy" || look === "calm" || look === "worried" || look === "shock";
  const eye = look === "shock" ? 0.3 : 0.19;
  return (
    <G transform={`translate(${x} ${y}) scale(${s})`}>
      <Ellipse cx={-0.85} cy={0.32} rx={0.2} ry={0.13} fill={blush} opacity={0.75} />
      <Ellipse cx={0.85} cy={0.32} rx={0.2} ry={0.13} fill={blush} opacity={0.75} />
      {look === "shock" ? <Path d="M-0.86 -0.12 a0.36 0.36 0 1 0 0.72 0 a0.36 0.36 0 1 0 -0.72 0 M0.14 -0.12 a0.36 0.36 0 1 0 0.72 0 a0.36 0.36 0 1 0 -0.72 0" fill="#fff" /> : null}
      {open ? (
        <>
          <Circle cx={-0.5} cy={-0.1} r={eye} fill={ink} />
          <Circle cx={0.5} cy={-0.1} r={eye} fill={ink} />
          <Circle cx={-0.44} cy={-0.17} r={0.07} fill="#fff" />
          <Circle cx={0.56} cy={-0.17} r={0.07} fill="#fff" />
        </>
      ) : null}
      {look === "sleepy" ? <Path {...line} d="M-0.75 -0.1 H-0.25 M0.25 -0.1 H0.75 M-0.6 -0.02 a0.12 0.12 0 0 0 0.22 0 M0.38 -0.02 a0.12 0.12 0 0 0 0.22 0" /> : null}
      {look === "asleep" ? <Path {...line} d="M-0.75 -0.12 q0.25 0.26 0.5 0 M0.25 -0.12 q0.25 0.26 0.5 0" /> : null}
      {look === "dizzy" ? <Path {...line} d="M-0.7 -0.3 l0.4 0.4 M-0.3 -0.3 l-0.4 0.4 M0.3 -0.3 l0.4 0.4 M0.7 -0.3 l-0.4 0.4" /> : null}
      {look === "worried" ? <Path {...line} d="M-0.78 -0.42 l0.36 -0.16 M0.78 -0.42 l-0.36 -0.16 M-0.24 0.5 q0.24 -0.24 0.48 0" /> : null}
      {look === "happy" ? <Path d="M-0.36 0.24 H0.36 Q0.32 0.72 0 0.72 Q-0.32 0.72 -0.36 0.24 Z" fill={ink} /> : null}
      {look === "happy" ? <Path d="M-0.17 0.6 Q0 0.44 0.17 0.6 Q0 0.72 -0.17 0.6 Z" fill="#FF6B7D" /> : null}
      {look === "calm" ? <Path {...line} d="M-0.24 0.3 q0.24 0.26 0.48 0" /> : null}
      {look === "sleepy" ? <Ellipse cy={0.5} rx={0.2} ry={0.27} fill={ink} /> : null}
      {look === "asleep" ? <Path {...line} d="M-0.14 0.4 q0.14 0.12 0.28 0" /> : null}
      {look === "shock" ? <Ellipse cy={0.58} rx={0.19} ry={0.24} fill={ink} /> : null}
      {look === "dizzy" ? <Path {...line} d="M-0.4 0.45 q0.13 -0.2 0.27 0 t0.27 0 t0.27 0" /> : null}
    </G>
  );
}

// Small things that keep moving from one place to another: rain, bubbles, streaks.
export function Stream({ loop, count, show = count, w, h, from, to, opacity = 1, drift = 0, children }: {
  loop: Num; count: number; show?: number; w: number; h: number;
  from: (i: number) => readonly [number, number]; to: (i: number) => readonly [number, number];
  opacity?: number; drift?: number; children: (i: number) => ReactNode;
}) {
  return (
    <>
      {Array.from({ length: Math.round(show) }, (_, i) => {
        // The golden ratio spreads the starts evenly for any count.
        const phase = (i * 0.618 + 0.13) % 1;
        const [x0, y0] = from(i);
        const [x1, y1] = to(i);
        const dx = travel(loop, phase, 0, x1 - x0);
        return (
          <Layer key={i} x={x0 - w / 2} y={y0 - h / 2} w={w} h={h} dx={drift ? Animated.add(dx, sway(loop, drift, phase, 2)) : dx} dy={travel(loop, phase, 0, y1 - y0)} opacity={appear(loop, phase, opacity)}>
            <Svg width="100%" height="100%" viewBox={`${-w / 2} ${-h / 2} ${w} ${h}`}>{children(i)}</Svg>
          </Layer>
        );
      })}
    </>
  );
}

const STARS = scatter(48, W, 230, 23);
export const Stars = memo(function Stars() {
  return (
    <G>
      {STARS.map(({ x, y, r }, i) => <Circle key={i} cx={x} cy={y} r={0.6 + r * 1.1} fill={i % 5 ? "#fff" : "#FFE8A3"} opacity={0.5 + r * 0.4} />)}
    </G>
  );
});

export function Glow({ id, x, y, r, color, ...motion }: { id: string; x: number; y: number; r: number; color: string } & Motion) {
  return (
    <Piece x={x - r} y={y - r} w={r * 2} h={r * 2} {...motion}>
      <Defs>
        <RadialGradient id={id} cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor={color} stopOpacity={0.95} />
          <Stop offset="0.35" stopColor={color} stopOpacity={0.45} />
          <Stop offset="1" stopColor={color} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
    </Piece>
  );
}
