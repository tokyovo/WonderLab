import type { ComponentRef, ReactNode, Ref } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SvgXml } from "react-native-svg";
import { useApp } from "./app-provider.tsx";
import { ANIMAL_COPY, UI, fill } from "./copy.ts";
import type { Animal } from "./family.ts";
import { MIN_TOUCH, RADIUS, SPACE, type Palette } from "./theme.ts";

type Tone = keyof Pick<Palette, "ink" | "muted" | "brand" | "ok" | "bad" | "onBrand" | "sunInk">;

export function Txt({
  size = 16,
  tone = "ink",
  bold = false,
  style,
  children,
  role,
}: {
  size?: number;
  tone?: Tone;
  bold?: boolean;
  style?: StyleProp<TextStyle>;
  children: ReactNode;
  role?: "header";
}) {
  const { theme } = useApp();
  const fontSize = theme.size(size);
  return (
    <Text
      accessibilityRole={role}
      style={[
        {
          color: theme.palette[tone],
          fontSize,
          lineHeight: Math.round(fontSize * 1.45),
          fontWeight: bold ? "800" : "400",
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export function Heading({ children, size = 20, center = false }: { children: ReactNode; size?: number; center?: boolean }) {
  return (
    <Txt size={size} bold role="header" style={{ textAlign: center ? "center" : "auto" }}>
      {children}
    </Txt>
  );
}

// RN widens AccessibilityRole with `| string`, so list the roles this button supports.
type ButtonRole = "button" | "link" | "radio" | "tab" | "switch";

export function Button({
  label,
  onPress,
  variant = "secondary",
  active = false,
  role = "button",
  accessibilityLabel,
  accessibilityHint,
  disabled = false,
  accent,
  style,
  testID,
}: {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "pill";
  active?: boolean;
  role?: ButtonRole;
  accessibilityLabel?: string;
  accessibilityHint?: string | undefined;
  disabled?: boolean;
  accent?: string | undefined;
  style?: StyleProp<ViewStyle>;
  testID?: string | undefined;
}) {
  const { theme } = useApp();
  const { palette } = theme;
  const fill = accent ?? palette.brand;
  const filled = variant === "primary" || active;
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole={role}
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{
        disabled,
        selected: role === "tab" ? active : undefined,
        checked: role === "radio" || role === "switch" ? active : undefined,
      }}
      style={({ pressed }) => [
        styles.button,
        variant === "pill" ? styles.pill : null,
        {
          backgroundColor: filled ? fill : palette.card,
          borderColor: filled ? fill : palette.line,
          borderWidth: theme.highContrast ? 2 : 1,
          opacity: disabled ? 0.5 : pressed ? 0.8 : 1,
        },
        style,
      ]}
    >
      <Text
        style={{
          color: filled ? palette.onBrand : palette.ink,
          fontSize: theme.size(15),
          fontWeight: "600",
          textAlign: "center",
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

// The chunky button for the one main action on a screen. It sinks when pressed.
export function BigButton({
  label,
  onPress,
  disabled = false,
  role = "button",
  accessibilityLabel,
  style,
  testID,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  role?: "button" | "link";
  accessibilityLabel?: string | undefined;
  style?: StyleProp<ViewStyle>;
  testID: string;
}) {
  const { theme, play } = useApp();
  const { palette } = theme;
  // The line color is black in high contrast, which would hide the label.
  const off = theme.highContrast ? palette.card : palette.line;
  return (
    <Pressable
      testID={testID}
      accessibilityRole={role}
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={() => {
        play("tap");
        onPress();
      }}
      style={({ pressed }) => [
        styles.big,
        {
          backgroundColor: disabled ? off : palette.sun,
          borderColor: palette.sunInk,
          borderBottomColor: theme.highContrast ? palette.sunInk : disabled ? off : "#D99A0B",
          borderWidth: theme.highContrast ? 2 : 0,
          borderBottomWidth: 5,
          transform: [{ translateY: pressed ? 3 : 0 }],
        },
        style,
      ]}
    >
      <Txt size={19} bold tone={disabled ? "ink" : "sunInk"} style={{ textAlign: "center" }}>
        {label}
      </Txt>
    </Pressable>
  );
}

// Text above this size is drawn small, as one layer, and then enlarged. Several
// emojis of 78 or more overflow Android's sheet of colored glyphs, and that took
// down the emulator each time a child reached the fourth story card.
const EMOJI_DRAWN = 48;

// Pictures that repeat what the text says, so screen readers skip them.
export function Emoji({ children, size }: { children: string; size: number }) {
  const drawn = Math.min(size, EMOJI_DRAWN);
  const text = (
    <Text
      allowFontScaling={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      aria-hidden
      style={{ fontSize: drawn, lineHeight: Math.round(drawn * 1.25), textAlign: "center" }}
    >
      {children}
    </Text>
  );
  if (size === drawn) return text;
  return (
    <View style={{ width: Math.round(size * 1.3), height: Math.round(size * 1.25), alignSelf: "center", alignItems: "center", justifyContent: "center" }}>
      <View renderToHardwareTextureAndroid style={{ transform: [{ scale: size / drawn }] }}>{text}</View>
    </View>
  );
}

export function Avatar({ animal, size = 40 }: { animal: Animal; size?: number }) {
  const { theme } = useApp();
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: theme.palette.sun,
      }}
    >
      <Emoji size={Math.round(size * 0.6)}>{ANIMAL_COPY[animal].icon}</Emoji>
    </View>
  );
}

export function Stars({ stars, size = 18 }: { stars: number; size?: number }) {
  const { locale, theme } = useApp();
  return (
    <View accessible accessibilityLabel={fill(UI[locale].starsLabel, { n: stars })} style={{ flexDirection: "row", gap: 2 }}>
      {[1, 2, 3].map((n) => (
        <View key={n} style={{ opacity: n <= stars ? 1 : 0.28 }}>
          <Emoji size={size < 30 ? theme.size(size) : size}>{n <= stars ? "⭐" : "☆"}</Emoji>
        </View>
      ))}
    </View>
  );
}

export type ChoiceOption<T extends string> = {
  readonly value: T;
  readonly label: string;
  readonly accessibilityLabel?: string;
};

// Radio semantics for settings (one value from a closed set); tab semantics
// where the choice swaps the content below it.
export function ChoiceGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  role = "radio",
  accentFor,
  testIDPrefix,
}: {
  label: string;
  options: readonly ChoiceOption<T>[];
  value: T;
  onChange: (value: T) => void;
  role?: "radio" | "tab";
  accentFor?: (value: T) => string;
  // Each option gets `${testIDPrefix}-${value}`, which Android exposes as resource-id.
  testIDPrefix?: string;
}) {
  return (
    <View
      accessibilityRole={role === "radio" ? "radiogroup" : "tablist"}
      accessibilityLabel={label}
      testID={testIDPrefix ? `${testIDPrefix}-group` : undefined}
      style={styles.row}
    >
      {options.map((option) => (
        <Button
          key={option.value}
          testID={testIDPrefix ? `${testIDPrefix}-${option.value}` : undefined}
          label={option.label}
          accessibilityLabel={option.accessibilityLabel ?? option.label}
          role={role}
          variant="pill"
          active={option.value === value}
          accent={accentFor?.(option.value)}
          onPress={() => onChange(option.value)}
        />
      ))}
    </View>
  );
}

// Some catalog SVGs omit preserveAspectRatio; slice fills the frame the way
// the web hero does instead of letterboxing.
function fillIllustration(svg: string): string {
  return svg.includes("preserveAspectRatio=")
    ? svg
    : svg.replace("<svg", '<svg preserveAspectRatio="xMidYMid slice"');
}

export function Illustration({ svg, aspect = 1.6 }: { svg: string; aspect?: number }) {
  return (
    <View
      style={[styles.illustration, { aspectRatio: aspect }]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <SvgXml xml={fillIllustration(svg)} width="100%" height="100%" />
    </View>
  );
}

export function Card({
  children,
  style,
  testID,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}) {
  const { theme } = useApp();
  return (
    <View
      testID={testID}
      style={[
        styles.card,
        {
          backgroundColor: theme.palette.card,
          borderColor: theme.palette.line,
          borderWidth: theme.highContrast ? 2 : 1,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

// Marks a topic that needs Plus. The card that holds it also puts the word in
// its accessibilityLabel, which replaces this text for screen readers.
export function PlusBadge({ testID }: { testID?: string }) {
  const { locale, theme } = useApp();
  return (
    <View
      testID={testID}
      style={[styles.badge, { borderColor: theme.palette.brand, borderWidth: theme.highContrast ? 2 : 1 }]}
    >
      <Txt size={12} tone="brand" bold>
        {UI[locale].plusBadge}
      </Txt>
    </View>
  );
}

export function Screen({
  children,
  edges = ["top"],
  testID,
  scroll,
}: {
  children: ReactNode;
  edges?: readonly ("top" | "bottom")[];
  testID: string;
  scroll?: Ref<ComponentRef<typeof ScrollView>>;
}) {
  const { theme } = useApp();
  return (
    <SafeAreaView edges={edges} style={{ flex: 1, backgroundColor: theme.palette.paper }}>
      <ScrollView ref={scroll} testID={testID} contentContainerStyle={styles.screen} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export const styles = StyleSheet.create({
  screen: { padding: SPACE.lg, gap: SPACE.lg, paddingBottom: SPACE.xl * 2 },
  row: { flexDirection: "row", flexWrap: "wrap", gap: SPACE.sm },
  button: {
    minHeight: MIN_TOUCH,
    minWidth: MIN_TOUCH,
    paddingHorizontal: SPACE.lg,
    paddingVertical: SPACE.sm,
    borderRadius: RADIUS.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  pill: { borderRadius: RADIUS.pill },
  illustration: { width: "100%", borderRadius: RADIUS.md, overflow: "hidden" },
  card: { borderRadius: RADIUS.md, padding: SPACE.lg, gap: SPACE.md },
  big: {
    minHeight: 60,
    borderRadius: RADIUS.md,
    borderBottomWidth: 5,
    paddingHorizontal: SPACE.lg,
    paddingVertical: SPACE.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    alignSelf: "flex-start",
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACE.sm,
    paddingVertical: 2,
  },
});
