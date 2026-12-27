// Pictures lead: across the top of a screen, and on the cards that open things.
import { StatusBar } from "expo-status-bar";
import { useIsFocused } from "expo-router";
import { useState, type ComponentRef, type ReactNode, type Ref } from "react";
import { Animated, Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from "react-native-svg";
import { useApp } from "./app-provider.tsx";
import { GRID_GAP } from "./grid.ts";
import { Icon, type IconName } from "./icon.tsx";
import { useGive } from "./motion.tsx";
import { SPACE } from "./theme.ts";
import { Title, Txt, styles as shared } from "./ui.tsx";
import { useTextScale } from "./use-grid.ts";

// Parts of the window: "tall" where the picture is the invitation and still
// leaves room for what is under it, "low" where words follow it, and "slim" where those words are many. "none" is for a window with
// no room for one, and keeps only the controls.
const HEADER = { tall: { wide: 0.62, high: 0.34 }, low: { wide: 0.7, high: 0.36 }, slim: { wide: 0.5, high: 0.25 }, none: { wide: 0, high: 0 } } as const;
const HILL = 44;
// The phone's clock and battery are white over a picture, so it is dark there.
const SHADE_FADE = 28;

// A screen whose picture runs to the edges and ends in the paper hill. The hill
// is the app's signature and belongs nowhere else. `controls` sit on the
// picture, so each needs a surface of its own, as RoundButton has.
export function PictureScreen({ testID, art, size, controls, gap = SPACE.xl, children, scroll, onHeader }: {
  testID: string;
  // Anything that fills its box, such as Art.
  art: ReactNode;
  size: keyof typeof HEADER;
  controls: ReactNode;
  // Between the parts under the picture.
  gap?: number;
  children: ReactNode;
  scroll?: Ref<ComponentRef<typeof ScrollView>>;
  // How tall the picture is, for scrolling to something under it.
  onHeader?: (height: number) => void;
}) {
  const { theme } = useApp();
  const { palette } = theme;
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const focused = useIsFocused();
  const [header, setHeader] = useState(0);
  const [past, setPast] = useState(false);
  const { wide, high } = HEADER[size];
  const bare = size === "none";
  return (
    <View style={{ flex: 1, backgroundColor: palette.paper }}>
      {focused ? <StatusBar style={past || bare ? "dark" : "light"} /> : null}
      <ScrollView
        ref={scroll}
        testID={testID}
        keyboardShouldPersistTaps="handled"
        scrollEventThrottle={32}
        onScroll={({ nativeEvent }) => setPast(header > 0 && nativeEvent.contentOffset.y > header - HILL - insets.top)}
      >
        <View
          style={{ minHeight: Math.round(Math.min(width * wide, height * high)) + insets.top, paddingBottom: bare ? SPACE.sm : HILL }}
          onLayout={({ nativeEvent }) => {
            setHeader(nativeEvent.layout.height);
            onHeader?.(nativeEvent.layout.height);
          }}
        >
          {bare ? null : <View style={StyleSheet.absoluteFill}>{art}</View>}
          {insets.top > 0 && !bare ? <Shade height={insets.top} /> : null}
          <View style={[styles.controls, { paddingTop: insets.top + SPACE.md }]}>{controls}</View>
          {bare ? null : (
            <View style={styles.hill}>
              <Svg width="100%" height={HILL} viewBox="0 0 360 44" preserveAspectRatio="none">
                <Path d="M0 26C70 2 130 4 190 18S310 40 360 12V44H0z" fill={palette.paper} />
              </Svg>
            </View>
          )}
        </View>
        <View style={[shared.screen, { paddingTop: SPACE.xs, gap }]}>{children}</View>
      </ScrollView>
      {past ? <View style={[styles.top, { height: insets.top, backgroundColor: palette.paper }]} /> : null}
    </View>
  );
}

function Shade({ height }: { height: number }) {
  const total = height + SHADE_FADE;
  return (
    <View style={styles.top}>
      <Svg width="100%" height={total}>
        <Defs>
          <LinearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
            <Stop offset={0} stopColor="#231C3D" stopOpacity={0.55} />
            <Stop offset={height / total} stopColor="#231C3D" stopOpacity={0.55} />
            <Stop offset={1} stopColor="#231C3D" stopOpacity={0} />
          </LinearGradient>
        </Defs>
        <Rect width="100%" height={total} fill="url(#shade)" />
      </Svg>
    </View>
  );
}

// Cards side by side. Each takes its width from useGrid.
export function PictureGrid({ testID, children }: { testID?: string; children: ReactNode }) {
  return (
    <View testID={testID} style={styles.grid}>
      {children}
    </View>
  );
}

// Above this the words need the whole width, so a row's picture goes on top.
const ROW_SCALE = 1.5;

// A picture with a name, and the whole of it opens something. With a `width` it
// is a tile in a grid, without one a row with its picture beside the words.
export function PictureCard({ testID, face, art, title, note, mark, locked = false, width, accessibilityLabel, onPress, action, children }: {
  testID: string;
  // The part that opens the card, for moving a screen reader to it.
  face?: Ref<ComponentRef<typeof View>> | undefined;
  art: ReactNode;
  title: string;
  note?: string | undefined;
  // Shows on the picture what a tap does, where the lock would be.
  mark?: Extract<IconName, "play" | "book"> | undefined;
  // Draws the lock. The accessibilityLabel has to say it too.
  locked?: boolean;
  width?: number | undefined;
  accessibilityLabel: string;
  onPress: () => void;
  // One more control, in a strip of its own along the bottom. It is not inside
  // the part that opens the card, or a screen reader could not reach it.
  action?: ReactNode;
  // Stars, a progress bar or marks, under the words.
  children?: ReactNode;
}) {
  const { theme } = useApp();
  const give = useGive("card");
  const row = useTextScale() <= ROW_SCALE && width === undefined;
  return (
    <Animated.View style={[theme.surface, styles.card, width === undefined ? null : { width }, give.style]}>
      <Pressable
        ref={face}
        testID={testID}
        accessibilityRole="link"
        accessibilityLabel={accessibilityLabel}
        onPress={onPress}
        {...give.handlers}
        style={[styles.face, row ? styles.row : null]}
      >
        <View style={row ? styles.rowArt : styles.tileArt}>
          {/* Out of the layout: a row is as high as its words, and Android would make it as high as the picture file. */}
          <View style={StyleSheet.absoluteFill}>{art}</View>
          {locked ? (
            <View style={[styles.mark, styles.lock]}>
              <Icon name="lock" size={18} tone="onBrand" />
            </View>
          ) : mark ? (
            <View style={[theme.surface, styles.mark]}>
              <Icon name={mark} size={18} />
            </View>
          ) : null}
        </View>
        <View style={[styles.words, row ? styles.rowWords : null]}>
          <Title>{title}</Title>
          {note ? (
            <Txt tone="muted">
              {note}
            </Txt>
          ) : null}
          {children}
        </View>
      </Pressable>
      {action ? <View style={{ borderTopWidth: theme.highContrast ? 2 : 1, borderColor: theme.palette.line }}>{action}</View> : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  controls: { paddingHorizontal: SPACE.md, flexDirection: "row", alignItems: "flex-start", gap: SPACE.sm },
  hill: { position: "absolute", left: 0, right: 0, bottom: -1 },
  top: { position: "absolute", top: 0, left: 0, right: 0 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: GRID_GAP },
  card: { overflow: "hidden" },
  face: { flexGrow: 1 },
  row: { flexDirection: "row", minHeight: 96 },
  rowArt: { width: 124 },
  tileArt: { width: "100%", aspectRatio: 1.4 },
  words: { flexGrow: 1, gap: SPACE.xs, paddingHorizontal: SPACE.md, paddingTop: SPACE.xs, paddingBottom: SPACE.md },
  rowWords: { flex: 1, justifyContent: "center", paddingTop: SPACE.sm },
  mark: {
    position: "absolute",
    top: SPACE.sm,
    right: SPACE.sm,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  lock: { backgroundColor: "#231C3DD9" },
});
