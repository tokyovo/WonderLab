// The player's animal, as the one who comes along. It answers a few moments with
// a hop and a short line. Between them it sits still and says nothing new.
import { useEffect, useState, type ReactNode } from "react";
import { Animated, Easing, View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { NATIVE } from "./labs/motion.ts";
import { useReducedMotion } from "./motion.tsx";
import { RADIUS, SPACE, type TextSize } from "./theme.ts";
import { Avatar, Txt } from "./ui.tsx";

// There is no sad one: a miss makes the animal think along.
export type Mood = "calm" | "glad" | "think";

const RIM = 2;

const STEPS = Array.from({ length: 25 }, (_, i) => i / 24);
const curve = (at: (t: number) => number) => ({ inputRange: STEPS, outputRange: STEPS.map(at) });
const turn = (at: (t: number) => number) => ({ inputRange: STEPS, outputRange: STEPS.map((t) => `${at(t).toFixed(2)}deg`) });
const still = () => 0;

// Each runs from rest to rest. `lift` is in parts of the animal's size.
const MOVES: Record<Exclude<Mood, "calm">, { readonly ms: number; readonly lift: (t: number) => number; readonly tilt: (t: number) => number; readonly grow: (t: number) => number }> = {
  // Three hops, each lower than the one before, and larger all the while.
  glad: {
    ms: 1300,
    lift: (t) => -0.34 * Math.abs(Math.sin(t * Math.PI * 3)) * (1 - t * 0.6),
    tilt: (t) => 9 * Math.sin(t * Math.PI * 3) * (1 - t * 0.5),
    grow: (t) => Math.min(1, Math.sin(t * Math.PI) * 1.8),
  },
  // Puts its head on one side, and back.
  think: { ms: 1500, lift: still, tilt: (t) => -14 * Math.sin(Math.min(1, t * 1.15) * Math.PI), grow: still },
};

// Screen readers skip it, as they do every picture. Moves once for each new
// `beat`, so the same mood can answer twice. It never takes a tap.
// `swell` is how much larger it gets on the way, for a small one.
export function Buddy({ size, mood = "calm", beat = mood, delay = 0, swell = 0.15 }: { size: number; mood?: Mood; beat?: string; delay?: number; swell?: number }) {
  const { profile, theme } = useApp();
  const reduced = useReducedMotion();
  const [time] = useState(() => new Animated.Value(0));
  useEffect(() => {
    if (mood === "calm" || reduced) return;
    time.setValue(0);
    const run = Animated.timing(time, { toValue: 1, delay, duration: MOVES[mood].ms, easing: Easing.linear, useNativeDriver: NATIVE });
    run.start();
    return () => {
      run.stop();
      time.setValue(0);
    };
  }, [mood, beat, delay, reduced, time]);
  const { lift, tilt, grow } = MOVES[mood === "calm" ? "glad" : mood];
  return (
    <Animated.View
      style={{
        pointerEvents: "none",
        borderRadius: size,
        // A rim of paper, so it stands out on a picture and on yellow.
        borderWidth: RIM,
        borderColor: theme.highContrast ? theme.palette.ink : theme.palette.card,
        transform: [{ translateY: time.interpolate(curve((t) => lift(t) * size)) }, { rotate: time.interpolate(turn(tilt)) }, { scale: time.interpolate(curve((t) => 1 + grow(t) * swell)) }],
      }}
    >
      <Avatar animal={profile.animal} size={size - RIM * 2} />
    </Animated.View>
  );
}

const TAIL = 12;

// The animal and what it says, in a bubble of paper.
export function Says({ size = 64, mood, beat, delay, testID, words = "body", children }: { size?: number; mood?: Mood; beat?: string; delay?: number; testID?: string; words?: TextSize; children: string }) {
  return (
    <View testID={testID} style={{ flexDirection: "row", alignItems: "center", gap: SPACE.md, maxWidth: "100%" }}>
      <Buddy size={size} {...(mood ? { mood } : {})} {...(beat ? { beat } : {})} {...(delay ? { delay } : {})} />
      <Bubble>
        <Txt size={words} bold>
          {children}
        </Txt>
      </Bubble>
    </View>
  );
}

function Bubble({ children }: { children: ReactNode }) {
  const { theme } = useApp();
  const { backgroundColor, borderColor } = theme.surface;
  const edge = theme.highContrast ? 2 : 0;
  return (
    <View style={{ flexShrink: 1, borderRadius: RADIUS.md, borderWidth: edge, borderColor, backgroundColor, paddingHorizontal: SPACE.lg, paddingVertical: SPACE.sm }}>
      {/* A square on its corner, half under the bubble, makes the tail. */}
      <View
        style={{
          position: "absolute",
          left: -TAIL / 2 - edge / 2,
          top: "50%",
          width: TAIL,
          height: TAIL,
          marginTop: -TAIL / 2,
          backgroundColor,
          borderLeftWidth: edge,
          borderBottomWidth: edge,
          borderColor,
          transform: [{ rotate: "45deg" }],
        }}
      />
      {children}
    </View>
  );
}
