import { useEffect, useState, type ReactNode } from "react";
import { AccessibilityInfo, Animated, Easing, View, type StyleProp, type ViewStyle } from "react-native";

let reduced = false;
void AccessibilityInfo.isReduceMotionEnabled().then((on) => {
  reduced = on;
});

export function useReducedMotion(): boolean {
  const [on, setOn] = useState(reduced);
  useEffect(() => {
    let cancelled = false;
    void AccessibilityInfo.isReduceMotionEnabled().then((value) => {
      reduced = value;
      if (!cancelled) setOn(value);
    });
    const listener = AccessibilityInfo.addEventListener("reduceMotionChanged", (value) => {
      reduced = value;
      setOn(value);
    });
    return () => {
      cancelled = true;
      listener.remove();
    };
  }, []);
  return on;
}

// Springs its children in once. With reduced motion they are simply there.
export function PopIn({ children, delay = 0, style }: { children: ReactNode; delay?: number; style?: StyleProp<ViewStyle> }) {
  const still = useReducedMotion();
  const [value] = useState(() => new Animated.Value(0));
  useEffect(() => {
    if (still) {
      value.setValue(1);
      return;
    }
    const spring = Animated.spring(value, { toValue: 1, delay, friction: 6, tension: 70, useNativeDriver: true });
    spring.start();
    return () => spring.stop();
  }, [value, delay, still]);
  const scale = value.interpolate({ inputRange: [0, 1], outputRange: [0.85, 1] });
  return <Animated.View style={[style, { opacity: value, transform: [{ scale }] }]}>{children}</Animated.View>;
}

// A slow, small bob that makes the main picture feel alive. A screen that is
// covered pauses it, or it can hold up the screen on top of a slow phone.
export function Bob({ children, paused = false }: { children: ReactNode; paused?: boolean }) {
  const still = useReducedMotion() || paused;
  const [value] = useState(() => new Animated.Value(0));
  useEffect(() => {
    if (still) {
      value.setValue(0);
      return;
    }
    const step = (toValue: number) =>
      Animated.timing(value, { toValue, duration: 1400, easing: Easing.inOut(Easing.sin), useNativeDriver: true });
    const loop = Animated.loop(Animated.sequence([step(1), step(0)]));
    loop.start();
    return () => loop.stop();
  }, [value, still]);
  const translateY = value.interpolate({ inputRange: [0, 1], outputRange: [0, -8] });
  return <Animated.View style={{ transform: [{ translateY }] }}>{children}</Animated.View>;
}

const CONFETTI = ["#FFC93C", "#F0567A", "#12B886", "#38BDF8", "#FF8A4C"];

export function Confetti() {
  const still = useReducedMotion();
  const [value] = useState(() => new Animated.Value(0));
  useEffect(() => {
    const fall = Animated.timing(value, { toValue: 1, duration: 2600, easing: Easing.out(Easing.quad), useNativeDriver: true });
    fall.start();
    return () => fall.stop();
  }, [value]);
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
