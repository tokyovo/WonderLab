import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { AccessibilityInfo, Animated, Easing, Pressable, View, type PressableProps, type StyleProp, type ViewStyle } from "react-native";
import { NATIVE } from "./labs/motion.ts";

let reduced = false;
const watchers = new Set<() => void>();
function setReduced(on: boolean) {
  if (on === reduced) return;
  reduced = on;
  for (const tell of watchers) tell();
}
void AccessibilityInfo.isReduceMotionEnabled().then(setReduced);
AccessibilityInfo.addEventListener("reduceMotionChanged", setReduced);

function watch(tell: () => void) {
  watchers.add(tell);
  return () => void watchers.delete(tell);
}
const isReduced = () => reduced;

export function useReducedMotion(): boolean {
  return useSyncExternalStore(watch, isReduced, isReduced);
}

// True once `ms` have passed with the same `key`.
export function useWaited(key: string, ms: number): boolean {
  const [passed, setPassed] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => setPassed(key), ms);
    return () => clearTimeout(timer);
  }, [key, ms]);
  return passed === key;
}

// Everything below runs once, off the JS thread on a phone, and never holds up
// a tap. With reduced motion things are simply there.

// Plays 0 to 1 when it appears.
function useEntrance(start: (value: Animated.Value) => Animated.CompositeAnimation): Animated.Value {
  const still = useReducedMotion();
  const [value] = useState(() => new Animated.Value(still ? 1 : 0));
  const [first] = useState(() => start);
  useEffect(() => {
    if (still) {
      value.setValue(1);
      return;
    }
    const run = first(value);
    run.start();
    return () => run.stop();
  }, [value, first, still]);
  return value;
}

// Springs its children in. A smaller `from` makes more of the arrival.
export function PopIn({ children, delay = 0, from = 0.85, style }: { children: ReactNode; delay?: number; from?: number; style?: StyleProp<ViewStyle> }) {
  const value = useEntrance((to) => Animated.spring(to, { toValue: 1, delay, friction: 6, tension: 70, useNativeDriver: NATIVE }));
  const opacity = value.interpolate({ inputRange: [0, 0.4], outputRange: [0, 1], extrapolate: "clamp" });
  const scale = value.interpolate({ inputRange: [0, 1], outputRange: [from, 1] });
  return <Animated.View style={[style, { opacity, transform: [{ scale }] }]}>{children}</Animated.View>;
}

// Comes down onto its place from above the page, as a stamp does.
export function Land({ children, delay }: { children: ReactNode; delay: number }) {
  const value = useEntrance((to) => Animated.timing(to, { toValue: 1, delay, duration: 260, easing: Easing.out(Easing.back(2)), useNativeDriver: NATIVE }));
  const opacity = value.interpolate({ inputRange: [0, 0.4], outputRange: [0, 1], extrapolate: "clamp" });
  const scale = value.interpolate({ inputRange: [0, 1], outputRange: [2, 1] });
  return <Animated.View style={{ opacity, transform: [{ scale }] }}>{children}</Animated.View>;
}

// A small hop, once, at the moment `up` turns true.
export function Lift({ up, style, children }: { up: boolean; style?: StyleProp<ViewStyle>; children: ReactNode }) {
  const [value] = useState(() => new Animated.Value(0));
  const was = useRef(up);
  useEffect(() => {
    const now = up && !was.current;
    was.current = up;
    if (!now || reduced) return;
    const hop = Animated.sequence([
      Animated.timing(value, { toValue: 1, duration: 130, easing: Easing.out(Easing.quad), useNativeDriver: NATIVE }),
      Animated.spring(value, { toValue: 0, friction: 5, tension: 120, useNativeDriver: NATIVE }),
    ]);
    hop.start();
    return () => {
      hop.stop();
      value.setValue(0);
    };
  }, [up, value]);
  const translateY = value.interpolate({ inputRange: [0, 1], outputRange: [0, -7] });
  const scale = value.interpolate({ inputRange: [0, 1], outputRange: [1, 1.02] });
  return <Animated.View style={[style, { transform: [{ translateY }, { scale }] }]}>{children}</Animated.View>;
}

// How far a thing gives under a finger: a card shrinks a little, and the big
// button sinks onto its edge.
const GIVES = {
  card: (value: Animated.Value) => [{ scale: value.interpolate({ inputRange: [0, 1], outputRange: [1, 0.96] }) }],
  button: (value: Animated.Value) => [{ translateY: value.interpolate({ inputRange: [0, 1], outputRange: [0, 4] }) }, { scale: value.interpolate({ inputRange: [0, 1], outputRange: [1, 0.985] }) }],
};

// With reduced motion a press dims the thing instead of moving it.
export function useGive(give: keyof typeof GIVES) {
  const [parts] = useState(() => {
    const move = new Animated.Value(0);
    const dim = new Animated.Value(1);
    return {
      style: { opacity: dim, transform: GIVES[give](move) },
      handlers: {
        onPressIn: () => {
          if (reduced) dim.setValue(0.75);
          else Animated.timing(move, { toValue: 1, duration: 70, easing: Easing.out(Easing.quad), useNativeDriver: NATIVE }).start();
        },
        onPressOut: () => {
          dim.setValue(1);
          if (reduced) move.setValue(0);
          else Animated.spring(move, { toValue: 0, friction: 5, tension: 160, useNativeDriver: NATIVE }).start();
        },
      },
    };
  });
  return parts;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// A Pressable that gives. It owns its opacity and transform, so `style` must not set them.
export function Press({ give = "card", style, ...props }: Omit<PressableProps, "style" | "onPressIn" | "onPressOut"> & { give?: keyof typeof GIVES; style?: StyleProp<ViewStyle> }) {
  const { style: moved, handlers } = useGive(give);
  return <AnimatedPressable {...props} {...handlers} style={[style, moved]} />;
}

const CONFETTI = ["#FFC93C", "#F0567A", "#12B886", "#38BDF8", "#FF8A4C"];

export function Confetti() {
  const still = useReducedMotion();
  const [value] = useState(() => new Animated.Value(0));
  useEffect(() => {
    if (still) return;
    const fall = Animated.timing(value, { toValue: 1, duration: 2600, easing: Easing.out(Easing.quad), useNativeDriver: NATIVE });
    fall.start();
    return () => fall.stop();
  }, [value, still]);
  if (still) return null;
  const opacity = value.interpolate({ inputRange: [0, 0.75, 1], outputRange: [1, 1, 0] });
  return (
    <View
      style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, pointerEvents: "none", overflow: "hidden" }}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {Array.from({ length: 34 }, (_, i) => (
        <Animated.View
          key={i}
          style={{
            position: "absolute",
            left: `${(i * 37) % 100}%`,
            top: -20,
            width: 10,
            height: 14,
            borderRadius: 3,
            backgroundColor: CONFETTI[i % CONFETTI.length],
            opacity,
            transform: [
              { translateY: value.interpolate({ inputRange: [0, 1], outputRange: [0, 480 + (i % 7) * 60] }) },
              { rotate: value.interpolate({ inputRange: [0, 1], outputRange: ["0deg", `${360 + i * 40}deg`] }) },
            ],
          }}
        />
      ))}
    </View>
  );
}
