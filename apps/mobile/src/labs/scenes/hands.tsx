// Playing a tune lab with a finger in its picture. A zone is something to
// touch. It moves the same values as the sliders, which stay as the exact way
// and the way for a screen reader, so nothing here is read aloud.
import { tuneEngine, type Locale, type Text, type TuneConfig } from "@wonderlab/shared";
import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { Animated, View } from "react-native";
import { Circle, G, Path } from "react-native-svg";
import { Art, clamp, DragPad, Emoji, formatStep, Layer, NIGHT, snap, Tag, useScale, W, withUnit } from "../kit.tsx";
import { interpolate, NATIVE, useSpring, useValue } from "../motion.ts";
import type { Point, Touch, Values } from "./gestures.ts";
import { GRIPS } from "./grips.tsx";
import { SCENE_H, type Mood } from "./paint.tsx";
import type { Touching } from "./types.ts";

export type Sign = "x" | "y" | "any" | "aim" | "spin" | "pour" | "plus" | "minus" | "tap";
export type Zone = {
  readonly id: string;
  // The sliders it moves. Their values show while the finger is down.
  readonly sliders: readonly number[];
  // Where its knob sits, and the way the hint's finger moves from there.
  readonly at: Point;
  readonly sign: Sign;
  readonly demo: readonly Point[];
  readonly say: Text;
  // Pulled loose, so its ring follows the finger off its place.
  readonly loose?: boolean;
  // A way back, such as drying the sand. It gets no hint.
  readonly quiet?: boolean;
  readonly hit: (p: Point) => boolean;
  readonly grab: (p: Point) => Touch;
};
export type Hand = Values & {
  readonly setAll: (values: readonly number[]) => void;
  readonly tug: (x: number, y: number) => void;
  readonly letGo: () => void;
  // Does `act` now, and again every `ms` until the finger lifts.
  readonly keep: (ms: number, act: () => void) => Touch;
  readonly later: (ms: number, act: () => void) => void;
  readonly reorder: (order: readonly number[]) => void;
  // Shows a value the finger is only aiming at. Null shows the real ones.
  readonly aim: (value: number | null) => void;
};
// What a lab's zones and extra art are drawn from.
export type Stage = { readonly values: readonly number[]; readonly fractions: readonly number[]; readonly touching: Touching; readonly mood: Mood };
export type Grip = { readonly zones: (stage: Stage, hand: Hand) => readonly Zone[]; readonly Extra?: (stage: Stage & { still: boolean }) => ReactNode };

type Look = { held: string | null; order: readonly number[]; aim: number | null };
type Live = { values: readonly number[]; change: (values: readonly number[]) => void; show: (patch: Partial<Look>) => void; still: boolean };

function makeHand(config: TuneConfig) {
  const tug = { x: new Animated.Value(0), y: new Animated.Value(0) };
  let live: Live | null = null;
  let beat: ReturnType<typeof setInterval> | undefined;
  let wait: ReturnType<typeof setTimeout> | undefined;
  let touch: Touch | null = null;
  const get = (slider: number) => live?.values[slider] ?? 0;
  const setAll = (next: readonly number[]) => {
    if (!live) return;
    const values = next.map((value, i) => {
      const s = config.sliders[i];
      return s ? snap(value, s.min, s.max, s.step) : value;
    });
    if (values.every((value, i) => value === get(i))) return;
    live.values = values;
    live.change(values);
  };
  const set = (slider: number, value: number) => setAll((live?.values ?? []).map((old, i) => (i === slider ? value : old)));
  const hand: Hand = {
    get,
    set,
    setAll,
    step(slider, by) {
      const size = config.sliders[slider]?.step ?? 1;
      const old = get(slider);
      if (by !== 0) set(slider, old + by * size);
      return Math.round((get(slider) - old) / size);
    },
    tug(x, y) {
      tug.x.setValue(x);
      tug.y.setValue(y);
    },
    letGo() {
      for (const value of [tug.x, tug.y])
        if (live?.still) value.setValue(0);
        else Animated.spring(value, { toValue: 0, tension: 170, friction: 5, useNativeDriver: NATIVE }).start();
    },
    keep(ms, act) {
      clearInterval(beat);
      act();
      beat = setInterval(act, ms);
      return { end: () => clearInterval(beat) };
    },
    later(ms, act) {
      clearTimeout(wait);
      wait = setTimeout(act, ms);
    },
    reorder: (order) => live?.show({ order }),
    aim: (aim) => live?.show({ aim }),
  };
  return {
    hand,
    tug,
    begin(zone: Zone, p: Point) {
      clearTimeout(wait);
      touch = zone.grab(p);
    },
    move: (p: Point) => touch?.move?.(p),
    end() {
      touch?.end?.();
      touch = null;
    },
    follow: (next: Live) => void (live = next),
    stop() {
      clearInterval(beat);
      clearTimeout(wait);
      live = null;
    },
  };
}

// Zones a child has already used since the app opened need no more hints.
const learned = new Set<string>();

export function useHands({ config, values, fractions, change, locale, still }: {
  config: TuneConfig; values: readonly number[]; fractions: readonly number[]; low: boolean;
  change: (values: readonly number[]) => void; locale: Locale; still: boolean;
}): { readonly touching: Touching; readonly overlay: ReactNode } {
  const [{ hand, tug, begin, move, end, follow, stop }] = useState(() => makeHand(config));
  const [view, setView] = useState<Look>({ held: null, order: [0, 1, 2, 3], aim: null });
  useLayoutEffect(() => follow({ values, change, still, show: (patch) => setView((old) => ({ ...old, ...patch })) }));
  useEffect(() => stop, [stop]);
  const touching: Touching = { held: view.held, tug, order: view.order };
  const grip = GRIPS[config.scene];
  if (!grip) return { touching, overlay: null };
  const mood = config.bands[tuneEngine.read(config, { values }).band]?.mood ?? "low";
  const stage: Stage = { values, fractions, touching, mood };
  const zones = grip.zones(stage, hand);
  const key = (zone: Zone) => `${config.scene} ${zone.id.split("-")[0]}`;
  const held = zones.find((zone) => zone.id === view.held);
  const next = held ? undefined : zones.find((zone) => !zone.quiet && !learned.has(key(zone)));
  const words = held
    ? held.sliders.map((i) => {
        const s = config.sliders[i];
        return s ? `${s.icon} ${withUnit(formatStep(view.aim ?? values[i] ?? s.min, s.step, locale), s.unit)}` : "";
      }).join("   ")
    : next?.say[locale];
  const { Extra } = grip;
  return {
    touching,
    overlay: (
      <>
        <View aria-hidden importantForAccessibility="no-hide-descendants" pointerEvents="none" style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0 }}>
          {Extra ? <Extra {...stage} still={still} /> : null}
          {zones.map((zone) => <Knob key={zone.id} zone={zone} tug={tug} held={zone.id === view.held} small={learned.has(key(zone))} still={still} />)}
          {next ? <Hint key={next.id} zone={next} still={still} /> : null}
          {words ? <Caption low={(next?.at.y ?? SCENE_H) < 112}>{words}</Caption> : null}
        </View>
        <Pad
          zones={zones}
          onStart={(zone, p) => {
            learned.add(key(zone));
            setView((old) => ({ ...old, held: zone.id }));
            begin(zone, p);
          }}
          onMove={move}
          onEnd={() => {
            end();
            setView((old) => ({ ...old, held: null, aim: null }));
          }}
        />
      </>
    ),
  };
}

// The words sit at the top, or at the bottom when they would cover the object they
// are about. Small pictures wrap them onto two lines.
function Caption({ low, children }: { low: boolean; children: string }) {
  const k = useScale();
  return <Tag x={W / 2} y={low ? SCENE_H - 2 - (k < 0.8 ? 40 : 24) / k : 6} w={340} tone="dark">{children}</Tag>;
}

// A small phone shrinks the picture, but never what a finger can hit: this many
// points around a handle always count.
const REACH = 25;
function Pad({ zones, onStart, onMove, onEnd }: { zones: readonly Zone[]; onStart: (zone: Zone, p: Point) => void; onMove: (p: Point) => void; onEnd: () => void }) {
  const k = useScale();
  const far = (zone: Zone, p: Point) => Math.hypot(p.x - zone.at.x, p.y - zone.at.y);
  const under = (p: Point) =>
    zones.find((zone) => zone.hit(p)) ?? zones.filter((zone) => far(zone, p) * k <= REACH).sort((a, b) => far(a, p) - far(b, p))[0];
  return (
    <DragPad
      testID="lab-hand" h={SCENE_H} claims={(p) => under(p) !== undefined}
      onStart={(p) => {
        const zone = under(p);
        if (zone) onStart(zone, p);
      }}
      onMove={onMove} onEnd={onEnd}
    />
  );
}

const SIGNS: Record<Sign, ReactNode> = {
  x: <Path d="M-9 0 H9 M-5 -5 L-10 0 L-5 5 M5 -5 L10 0 L5 5" />,
  y: <Path d="M0 -9 V9 M-5 -5 L0 -10 L5 -5 M-5 5 L0 10 L5 5" />,
  aim: <Path transform="rotate(-38)" d="M-9 0 H9 M3 -6 L10 0 L3 6" />,
  any: <Path d="M-9 0 H9 M0 -9 V9 M-7 -3 L-10 0 L-7 3 M7 -3 L10 0 L7 3 M-3 -7 L0 -10 L3 -7 M-3 7 L0 10 L3 7" />,
  spin: <Path d="M7 -6 A9 9 0 1 0 9 2 M8 -12 V-5 H1" />,
  pour: <Path d="M0 -10 Q8 1 0 9 Q-8 1 0 -10 Z" fill="#6FC3E8" />,
  plus: <Path d="M-8 0 H8 M0 -8 V8" />,
  minus: <Path d="M-8 0 H8" />,
  tap: <><Circle r={9} /><Circle r={2.5} fill={NIGHT} /></>,
};

// A handle on everything that can be touched. Its sign shows the move until a
// child has made it once. Then a dot is enough, and the object is easier to see.
const ALWAYS: readonly Sign[] = ["plus", "minus", "pour"];
function Knob({ zone: { at, sign, loose }, tug, held, small, still }: { zone: Zone; tug: Touching["tug"]; held: boolean; small: boolean; still: boolean }) {
  const feel = { tension: 160, friction: 11 };
  const x = useSpring(at.x, still, feel);
  const y = useSpring(at.y, still, feel);
  const size = useSpring(held ? 1 : 0.94, still, feel);
  const dot = small && !ALWAYS.includes(sign);
  return (
    <Layer x={0} y={0} w={0.01} h={0.01} dx={held && loose ? Animated.add(x, tug.x) : x} dy={held && loose ? Animated.add(y, tug.y) : y}>
      <Art x={-26} y={-26} w={52} h={52} origin={[-26, -26]} scale={size}>
        {held ? (
          <><Circle r={21} fill="#FFE08A" fillOpacity={0.25} stroke={NIGHT} strokeWidth={6} strokeOpacity={0.5} /><Circle r={21} fill="none" stroke="#FFE08A" strokeWidth={3.5} /></>
        ) : dot ? (
          <Circle r={7} fill="#fff" opacity={0.9} stroke={NIGHT} strokeWidth={2.5} />
        ) : (
          <>
            <Circle r={16} fill="#fff" opacity={0.94} stroke={NIGHT} strokeWidth={2.5} />
            <G stroke={NIGHT} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" fill="none">{SIGNS[sign]}</G>
          </>
        )}
      </Art>
    </Layer>
  );
}

// A finger that shows the move three times, then waits at its start.
function Hint({ zone, still }: { zone: Zone; still: boolean }) {
  const lap = useValue(0);
  useEffect(() => {
    if (still) return;
    const show = Animated.loop(Animated.timing(lap, { toValue: 1, duration: 1900, delay: 500, useNativeDriver: NATIVE }), { iterations: 3 });
    show.start(({ finished }) => finished && lap.setValue(0));
    return () => show.stop();
  }, [lap, still]);
  // Down, along the way, and up again.
  const stops = [zone.at, ...zone.demo];
  const times = stops.map((_, i) => 0.15 + (0.65 * i) / Math.max(1, stops.length - 1));
  const go = (axis: "x" | "y") => interpolate(lap, [0, ...times, 1], [0, ...stops.map((p) => p[axis] - zone.at[axis]), (stops.at(-1) ?? zone.at)[axis] - zone.at[axis]]);
  return <Emoji x={clamp(zone.at.x + 5, 20, W - 20)} y={zone.at.y + 22} size={34} dx={go("x")} dy={go("y")} scale={interpolate(lap, [0, 0.12, 0.84, 1], [1, 0.8, 0.8, 1])}>👆</Emoji>;
}
