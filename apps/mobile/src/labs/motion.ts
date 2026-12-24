import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { AccessibilityInfo, Animated, Easing, Platform, Vibration } from "react-native";
import { LabStillContext } from "./room.ts";

// Everything animates transform and opacity only, so Android can run it off
// the JS thread. react-native-web has no native driver.
export const NATIVE = Platform.OS !== "web";
export type Num = Animated.Value | Animated.AnimatedInterpolation<number> | ReturnType<typeof Animated.add>;

// Every animated node can be interpolated, but the types only agree on Value.
export const interpolate = <T extends number | string>(value: Num, inputRange: readonly number[], outputRange: readonly T[], clamped = false) =>
  (value as Animated.Value).interpolate({ inputRange: [...inputRange], outputRange: [...outputRange], ...(clamped ? { extrapolate: "clamp" as const } : {}) }) as Animated.AnimatedInterpolation<T>;

export function useValue(initial: number): Animated.Value {
  const [value] = useState(() => new Animated.Value(initial));
  return value;
}

export function useReducedMotion(): boolean {
  const still = useContext(LabStillContext);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    let live = true;
    void AccessibilityInfo.isReduceMotionEnabled().then((on) => live && setReduced(on));
    const sub = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduced);
    return () => {
      live = false;
      sub.remove();
    };
  }, []);
  return reduced || still?.moves === false;
}

// A value that runs 0 to 1 again and again while `active`. A new duration
// takes over at the end of the current lap, so speed changes do not jump.
export function useLoop(active: boolean, duration: number): Animated.Value {
  const value = useValue(0);
  const speed = useRef(duration);
  useEffect(() => {
    speed.current = duration;
  }, [duration]);
  useEffect(() => {
    if (!active) return;
    let live = true;
    const lap = () => {
      value.setValue(0);
      Animated.timing(value, { toValue: 1, duration: speed.current, easing: Easing.linear, useNativeDriver: NATIVE }).start(
        ({ finished }) => {
          if (live && finished) lap();
        },
      );
    };
    lap();
    return () => {
      live = false;
      value.stopAnimation();
      value.setValue(0);
    };
  }, [active, value]);
  return value;
}

// Follows `target` with weight. Jumps there when motion is reduced.
export function useSpring(target: number, reduced: boolean, feel: { tension?: number; friction?: number } = {}): Animated.Value {
  const value = useValue(target);
  const { tension = 60, friction = 6 } = feel;
  useEffect(() => {
    if (reduced) {
      value.setValue(target);
      return;
    }
    const spring = Animated.spring(value, { toValue: target, tension, friction, useNativeDriver: NATIVE });
    spring.start();
    return () => spring.stop();
  }, [target, reduced, tension, friction, value]);
  return value;
}

export function useGlide(target: number, reduced: boolean, duration = 450): Animated.Value {
  const value = useValue(target);
  useEffect(() => {
    const glide = Animated.timing(value, { toValue: target, duration: reduced ? 0 : duration, useNativeDriver: NATIVE });
    glide.start();
    return () => glide.stop();
  }, [target, reduced, duration, value]);
  return value;
}

// One smooth wave from a 0-to-1 loop, `phase` laps ahead, between -size and size.
const SAMPLES = Array.from({ length: 17 }, (_, i) => i / 16);
export const sway = (loop: Num, size: number, phase = 0, laps = 1): Animated.AnimatedInterpolation<number> =>
  interpolate(loop, SAMPLES, SAMPLES.map((s) => Math.sin((s * laps + phase) * Math.PI * 2) * size));

export const mapTo = (value: Num, from: readonly number[], to: readonly number[]): Animated.AnimatedInterpolation<number> =>
  interpolate(value, from, to, true);

// One buzz, or a pattern of pauses and buzzes.
export function buzz(ms: number | number[] = 12): void {
  if (Platform.OS === "android") Vibration.vibrate(ms);
}

// Calls `step` once on press, then again and again while the finger stays down.
export function useHold(step: () => void, every = 110): { start: () => void; stop: () => void } {
  const latest = useRef(step);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    latest.current = step;
  });
  const stop = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }, []);
  const start = useCallback(() => {
    stop();
    const again = () => {
      latest.current();
      timer.current = setTimeout(again, every);
    };
    timer.current = setTimeout(again, 380);
  }, [every, stop]);
  useEffect(() => stop, [stop]);
  return { start, stop };
}
