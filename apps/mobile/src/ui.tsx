import { memo, type ComponentRef, type ReactNode, type Ref } from "react";
import {
  Image,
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
import { COVERS } from "./covers.ts";
import type { Animal } from "./family.ts";
import { Icon, StarRow, type IconName } from "./icon.tsx";
import { Press } from "./motion.tsx";
import { LARGEST, MIN_TOUCH, PAGE_WIDTH, RADIUS, SPACE, TEXT, atMost, type Face, type Fitted, type Palette, type TextSize } from "./theme.ts";

export type Tone = keyof Pick<Palette, "ink" | "muted" | "brand" | "accent" | "ok" | "bad" | "onBrand" | "sunInk">;

// A raw number is no size, so words cannot leave the scale by accident.
type WordsSize = TextSize | Fitted;
const points = (size: WordsSize): number => (typeof size === "number" ? size : TEXT[size]);

type WordsProps = {
  size?: WordsSize;
  tone?: Tone;
  style?: StyleProp<Omit<TextStyle, "fontSize">>;
  children: ReactNode;
  role?: "header";
};

function Words({ face, size = "body", tone = "ink", style, children, role }: WordsProps & { face: Face }) {
  const { theme } = useApp();
  return (
    <Text accessibilityRole={role} style={[theme.type(face, points(size)), { color: theme.palette[tone] }, style]}>
      {children}
    </Text>
  );
}

// Words to read.
export function Txt({ bold = false, ...words }: WordsProps & { bold?: boolean }) {
  return <Words face={bold ? "strong" : "text"} {...words} />;
}

// The name of a thing, such as a wonder on its card.
export function Title({ size = "large", ...words }: WordsProps) {
  return <Words face="title" size={size} {...words} />;
}

// The name of a screen, from 26 up, or of one of its parts.
export function Heading({ children, size = "title", center = false }: { children: ReactNode; size?: WordsSize; center?: boolean }) {
  const { theme } = useApp();
  const most = atMost(theme, "display", LARGEST.display);
  return (
    <Words face={points(size) < 26 ? "title" : "display"} size={points(size) > most ? most : size} role="header" style={{ textAlign: center ? "center" : "auto" }}>
      {children}
    </Words>
  );
}

// RN widens AccessibilityRole with `| string`, so list the roles this button supports.
type ButtonRole = "button" | "link" | "radio" | "tab" | "switch";

// "primary" is filled, for the one thing a card asks for. "quiet" has no box.
// The one main action of a screen is a BigButton.
export function Button({
  ref,
  label,
  icon,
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
  // For moving a screen reader to it.
  ref?: Ref<ComponentRef<typeof View>>;
  label: string;
  icon?: IconName;
  onPress: () => void;
  variant?: "primary" | "secondary" | "pill" | "quiet";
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
  const quiet = variant === "quiet" && !filled;
  return (
    <Pressable
      ref={ref}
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
        theme.surface,
        styles.button,
        // A thin line all around, or it would vanish on a white card.
        theme.highContrast ? null : styles.outline,
        variant === "pill" ? styles.pill : null,
        quiet ? styles.quiet : null,
        filled ? { backgroundColor: fill, borderColor: fill } : null,
        { opacity: disabled ? 0.5 : pressed ? 0.8 : 1 },
        style,
      ]}
    >
      {icon ? <Icon name={icon} size={theme.size(20)} tone={filled ? "onBrand" : "ink"} /> : null}
      <Title size="body" tone={filled ? "onBrand" : "ink"} style={styles.label}>
        {label}
      </Title>
    </Pressable>
  );
}

// The chunky button for the one main action on a screen. It sinks when pressed.
export function BigButton({
  label,
  icon,
  onPress,
  disabled = false,
  role = "button",
  accessibilityLabel,
  style,
  testID,
}: {
  label: string;
  icon?: IconName;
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
    <Press
      give="button"
      testID={testID}
      accessibilityRole={role}
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={() => {
        play("tap");
        onPress();
      }}
      style={[
        styles.big,
        {
          backgroundColor: disabled ? off : palette.sun,
          borderColor: palette.sunInk,
          borderBottomColor: disabled && !theme.highContrast ? off : palette.sunEdge,
          borderWidth: theme.highContrast ? 2 : 0,
          borderBottomWidth: 5,
        },
        style,
      ]}
    >
      {icon ? <Icon name={icon} size={theme.size(24)} tone={disabled ? "ink" : "sunInk"} /> : null}
      <Words face="display" size={atMost(theme, "title", LARGEST.button)} tone={disabled ? "ink" : "sunInk"} style={styles.label}>
        {label}
      </Words>
    </Press>
  );
}

// A control that is only an icon. It stands on pictures as well as on paper.
export function RoundButton({
  testID,
  label,
  icon,
  filled = false,
  role = "button",
  disabled = false,
  onPress,
}: {
  testID: string;
  label: string;
  icon: IconName;
  // Shows that what it switches is on.
  filled?: boolean;
  role?: "button" | "link" | "switch";
  disabled?: boolean;
  onPress: () => void;
}) {
  const { theme } = useApp();
  return (
    <Pressable
      testID={testID}
      accessibilityRole={role}
      accessibilityLabel={label}
      accessibilityState={{ disabled, checked: role === "switch" ? filled : undefined }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [theme.surface, styles.round, { opacity: disabled ? 0.4 : pressed ? 0.7 : 1 }]}
    >
      <Icon name={icon} filled={filled} />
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
        flexShrink: 0,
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
    <View accessible accessibilityLabel={fill(UI[locale].starsLabel, { n: stars })}>
      <StarRow stars={stars} size={size < 30 ? theme.size(size) : size} />
    </View>
  );
}

// A small mark on a card, such as "Saved".
export function Mark({ icon, filled = false, label }: { icon: IconName; filled?: boolean; label: string }) {
  const { theme } = useApp();
  return (
    <View style={styles.mark}>
      <Icon name={icon} size={theme.size(16)} tone="ok" filled={filled} />
      <Txt size="small" tone="ok" bold style={styles.markLabel}>
        {label}
      </Txt>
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

// A catalog drawing that fills the box around it.
export const Art = memo(function Art({ svg }: { svg: string }) {
  return (
    <View style={styles.art} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden>
      <SvgXml xml={fillIllustration(svg)} width="100%" height="100%" />
    </View>
  );
});

// A topic's drawing for a card, ready-made. It is one native view, where Art is
// one for every shape, so use Art only for the one big picture on a screen.
export const Cover = memo(function Cover({ slug }: { slug: string }) {
  const cover = COVERS[slug];
  return cover === undefined ? null : (
    <View style={styles.art} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden>
      <Image source={cover} resizeMode="cover" fadeDuration={0} style={styles.art} accessible={false} />
    </View>
  );
});

export function Illustration({ svg, aspect = 1.6 }: { svg: string; aspect?: number }) {
  return (
    <View style={[styles.illustration, { aspectRatio: aspect }]}>
      <Art svg={svg} />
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
    <View testID={testID} style={[theme.surface, styles.card, style]}>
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
      <Txt size="small" tone="brand" bold>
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
      {/* Another screen in the same place starts at its top. */}
      <ScrollView key={testID} ref={scroll} testID={testID} contentContainerStyle={styles.screen} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export const styles = StyleSheet.create({
  screen: { width: "100%", maxWidth: PAGE_WIDTH, alignSelf: "center", padding: SPACE.lg, gap: SPACE.xl, paddingBottom: SPACE.xl * 2 },
  row: { flexDirection: "row", flexWrap: "wrap", gap: SPACE.sm },
  button: {
    flexDirection: "row",
    gap: SPACE.sm,
    minHeight: MIN_TOUCH,
    minWidth: MIN_TOUCH,
    paddingHorizontal: SPACE.lg,
    paddingVertical: SPACE.xs,
    borderRadius: RADIUS.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  outline: { borderWidth: 1, borderBottomWidth: 2 },
  label: { flexShrink: 1, textAlign: "center" },
  pill: { borderRadius: RADIUS.pill },
  quiet: { backgroundColor: "transparent", borderColor: "transparent", paddingHorizontal: SPACE.xs },
  round: { width: MIN_TOUCH, height: MIN_TOUCH, borderRadius: MIN_TOUCH / 2, alignItems: "center", justifyContent: "center" },
  art: { width: "100%", height: "100%" },
  illustration: { width: "100%", borderRadius: RADIUS.md, overflow: "hidden" },
  card: { padding: SPACE.lg, gap: SPACE.md },
  big: {
    flexDirection: "row",
    gap: SPACE.sm,
    minHeight: 60,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACE.lg,
    paddingVertical: SPACE.xs,
    alignItems: "center",
    justifyContent: "center",
  },
  mark: { flexDirection: "row", alignItems: "center", gap: SPACE.xs },
  markLabel: { flexShrink: 1 },
  badge: {
    alignSelf: "flex-start",
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACE.sm,
    paddingVertical: SPACE.xs,
  },
});
