import type { Locale } from "@wonderlab/shared";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import {
  Animated,
  Pressable,
  ScrollView,
  Text,
  View,
  type GestureResponderEvent,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import Svg, { G } from "react-native-svg";
import { useApp } from "../app-provider.tsx";
import { accentRoom, MIN_TOUCH, type Face, type Theme } from "../theme.ts";
import { buzz, interpolate, mapTo, NATIVE, useHold, useValue, type Num } from "./motion.ts";
import { LabRoomContext, useStill } from "./room.ts";
import { formatNumber, formatStep, longest, say, widest, withUnit } from "./words.ts";

// Scenes are drawn in units of 360 by `height`, then scaled to the screen.
export { formatNumber, formatStep, longest, say, widest, withUnit };
export const W = 360;
export const INK = "#1D2338";
export const NIGHT = "#12162F";
const ScaleContext = createContext(1);
export const useScale = () => useContext(ScaleContext);

// A picture lower than its card leaves room on both sides. It is this many scene
// units wide, and the background runs on through it instead of leaving bars.
const SpillContext = createContext(0);
export const useSpill = () => useContext(SpillContext);
// Skies, walls and floors are drawn this far past both edges, as x and width.
const SPILL = 500;
export const WIDE = { x: -SPILL, width: W + SPILL * 2 } as const;
// A layer that touches an edge of the picture goes on past it. `middle` is
// where its own middle has moved to.
export function useReach(x: number, w: number): { readonly x: number; readonly w: number; readonly left: number; readonly middle: string } {
  const spill = useSpill();
  const left = x <= 0 ? spill : 0;
  const wide = left + w + (x + w >= W ? spill : 0);
  return { x: x - left, w: wide, left, middle: `${((left + w / 2) / wide) * 100}% 50%` };
}
// Stars, tiles and stripes, drawn again beside the picture.
export function Repeat({ children }: { children: ReactNode }) {
  const sides = Math.ceil(useSpill() / W);
  return Array.from({ length: sides * 2 + 1 }, (_, i) => <G key={i} transform={`translate(${(i - sides) * W} 0)`}>{children}</G>);
}
// A plain band of colour from side to side.
export const Strip = ({ y, h, color, opacity = 1 }: { y: number; h: number; color: string; opacity?: number }) => (
  <Layer x={WIDE.x} y={y} w={WIDE.width} h={h} style={{ backgroundColor: color, opacity }} />
);

export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
export const snap = (value: number, min: number, max: number, step: number) =>
  Number((min + clamp(Math.round((value - min) / step), 0, Math.floor((max - min) / step + 1e-9)) * step).toFixed(6));
// Scattered points that look random and are the same every time.
export function scatter(count: number, width: number, height: number, seed = 7): readonly { readonly x: number; readonly y: number; readonly r: number }[] {
  let state = seed;
  const next = () => (state = (state * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 5; i++) next();
  return Array.from({ length: count }, () => ({ x: next() * width, y: next() * height, r: next() }));
}

// Dark or white text, whichever reads better on `fill`.
export function inkOn(fill: string): string {
  const n = parseInt(fill.slice(1, 7), 16);
  const lum = [16, 8, 0].map((shift) => {
    const c = ((n >> shift) & 255) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * (lum[0] ?? 0) + 0.7152 * (lum[1] ?? 0) + 0.0722 * (lum[2] ?? 0) > 0.2 ? INK : "#FFFFFF";
}
export function blend(a: string, b: string, amount: number): string {
  const [x, y] = [a, b].map((hex) => parseInt(hex.slice(1, 7), 16)) as [number, number];
  const mix = [16, 8, 0].map((s) => Math.round(((x >> s) & 255) * (1 - amount) + ((y >> s) & 255) * amount));
  return `#${mix.map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

// The accent as it should look on a dark scene.
export const brighten = (accent: string) => (inkOn(accent) === INK ? accent : blend(accent, "#ffffff", 0.45));

// Rough screen colour of visible light, by wavelength in nanometres.
export function lightColor(nm: number): string {
  const stops: readonly [number, readonly [number, number, number]][] = [
    [380, [98, 0, 160]], [420, [120, 30, 230]], [460, [45, 90, 255]], [490, [0, 200, 240]], [520, [40, 210, 70]],
    [570, [215, 225, 30]], [590, [255, 200, 0]], [620, [255, 120, 20]], [660, [240, 40, 30]], [720, [170, 0, 10]],
  ];
  const x = clamp(nm, 380, 720);
  const i = Math.max(1, stops.findIndex(([at]) => at >= x));
  const [a, b] = [stops[i - 1], stops[i]] as [(typeof stops)[number], (typeof stops)[number]];
  const mix = (x - a[0]) / (b[0] - a[0]);
  return `#${[0, 1, 2].map((c) => Math.round((a[1][c] ?? 0) + ((b[1][c] ?? 0) - (a[1][c] ?? 0)) * mix).toString(16).padStart(2, "0")).join("")}`;
}

// A slider over visible light shows the colours themselves.
export const visibleColor = (unit: string): ((value: number) => string) | undefined =>
  unit === "nm" ? lightColor : unit === "THz" ? (value) => lightColor(299_792 / value) : undefined;

// The app's letters for the words in a lab. A set line gets room for the accents
// on top. The signs ↺ ▼ ✓ ✗ are not in our fonts, so they keep the phone's.
export function lettering(theme: Theme, face: Face, fontSize: number, lineHeight?: number): TextStyle {
  const letters = { ...theme.face(face), fontSize };
  if (lineHeight === undefined) return letters;
  return { ...letters, lineHeight, paddingTop: accentRoom(face, fontSize * theme.phoneScale, lineHeight * theme.phoneScale) };
}

// Words that change while a child drags. The box is always as tall as the
// longest of `options` needs, so nothing below it moves under the finger.
// The negative margin lays the hidden texts over each other.
function Steady({ testID, options, style, live = false, children }: { testID: string; options: readonly string[]; style: TextStyle; live?: boolean; children: string }) {
  return (
    <View>
      <View aria-hidden importantForAccessibility="no-hide-descendants" style={{ flexDirection: "row", overflow: "hidden", opacity: 0 }}>
        {[...options, children].map((text, i) => <Text key={i} style={[style, { width: "100%", marginRight: "-100%", flexShrink: 0 }]}>{text}</Text>)}
      </View>
      <View style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, justifyContent: "center" }}>
        <Text testID={testID} {...(live ? { accessibilityLiveRegion: "polite" as const } : {})} style={style}>{children}</Text>
      </View>
    </View>
  );
}

// Whether the lab must fit the play screen, whether its text is still small
// enough to sit beside other things, and whether the screen is so low that every
// bit of air has to go.
const SHORT = 520;
export function useSnug(): { readonly fits: boolean; readonly tight: boolean; readonly short: boolean } {
  const { theme } = useApp();
  const room = useContext(LabRoomContext);
  const fits = room !== null;
  const tight = fits && theme.size(100) < 125;
  return { fits, tight, short: tight && room.height < SHORT };
}

// Scrolls only when it must, and then shows that there is more below.
export function MoreBelow({ testID, fade, style, contentStyle, children }: { testID?: string; fade: string; style: ViewStyle; contentStyle?: ViewStyle; children: ReactNode }) {
  const [box, setBox] = useState(0);
  const [all, setAll] = useState(0);
  const [end, setEnd] = useState(false);
  const more = box > 0 && all - box > 6 && !end;
  return (
    <View style={style}>
      <ScrollView
        testID={testID} nestedScrollEnabled persistentScrollbar keyboardShouldPersistTaps="handled" style={{ flexGrow: 0, flexShrink: 1 }} contentContainerStyle={contentStyle}
        onLayout={(e) => setBox(e.nativeEvent.layout.height)} onContentSizeChange={(_, height) => setAll(height)} scrollEventThrottle={50}
        onScroll={({ nativeEvent: { contentOffset, contentSize, layoutMeasurement } }) => setEnd(contentOffset.y + layoutMeasurement.height > contentSize.height - 6)}
      >
        {children}
      </ScrollView>
      {more ? (
        <View testID="lab-more-below" aria-hidden importantForAccessibility="no-hide-descendants" style={{ position: "absolute", left: 0, right: 0, bottom: 0, alignItems: "center", pointerEvents: "none" }}>
          {[0.35, 0.75].map((opacity) => <View key={opacity} style={{ width: "100%", height: 8, backgroundColor: fade, opacity }} />)}
          <View style={{ position: "absolute", bottom: 2, width: 40, height: 22, borderRadius: 11, alignItems: "center", justifyContent: "center", backgroundColor: INK, borderWidth: 2, borderColor: "#fff" }}>
            <Text allowFontScaling={false} style={{ color: "#fff", fontSize: 13, lineHeight: 16, fontWeight: "900" }}>▼</Text>
          </View>
        </View>
      ) : null}
    </View>
  );
}

// The picture gives way before the controls do. It keeps this much, or this
// share of a tall screen, and then the controls scroll instead.
const SCENE_MIN = 150;
const SCENE_SHARE = 0.34;
// Shrinks before everything else in the frame.
export const GIVES_WAY = { flexGrow: 0, flexShrink: 9999 } as const;
export const useSceneMin = () => {
  const room = useContext(LabRoomContext);
  return !room ? 0 : room.height < SHORT ? SCENE_MIN : Math.min(260, room.height * SCENE_SHARE);
};

// Card with the scene on top and the controls below.
export function LabFrame({ scene, status, statuses = [], onReset, locale, children }: { scene: ReactNode; status: string; statuses?: readonly string[]; onReset: () => void; locale: Locale; children?: ReactNode }) {
  const { theme } = useApp();
  const { palette, highContrast } = theme;
  const room = useContext(LabRoomContext);
  const { short } = useSnug();
  if (useStill()) return scene;
  const controls = (
    <>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <View style={{ flex: 1, minHeight: theme.size(short ? 40 : 46), justifyContent: "center" }}>
          <Steady testID="lab-status" live options={statuses} style={{ ...lettering(theme, "strong", theme.size(short ? 16 : 17), theme.size(short ? 20 : 23)), color: palette.ink }}>{status}</Steady>
        </View>
        <Pressable
          testID="lab-reset"
          accessibilityRole="button"
          accessibilityLabel={say(locale, "Start again", "Làm lại từ đầu")}
          onPress={onReset}
          style={({ pressed }) => ({ width: MIN_TOUCH, height: MIN_TOUCH, borderRadius: 24, alignItems: "center", justifyContent: "center", backgroundColor: palette.paper, borderWidth: highContrast ? 2 : 1, borderColor: palette.line, transform: [{ rotate: pressed ? "-60deg" : "0deg" }] })}
        >
          <Text allowFontScaling={false} style={{ color: palette.ink, fontSize: 24, lineHeight: 28, fontWeight: "700" }}>↺</Text>
        </Pressable>
      </View>
      {children}
    </>
  );
  return (
    <View style={{ width: "100%", maxWidth: 560, alignSelf: "center", backgroundColor: palette.card, borderRadius: 28, borderWidth: highContrast ? 2 : 0, borderColor: palette.line, overflow: "hidden", ...(room ? { maxHeight: room.height } : {}) }}>
      {scene}
      {room ? (
        <MoreBelow testID="lab-controls" fade={palette.card} style={{ flexGrow: 0, flexShrink: 1 }} contentStyle={short ? { paddingHorizontal: 12, paddingTop: 3, paddingBottom: 4, gap: 3 } : { paddingHorizontal: 12, paddingVertical: 8, gap: 8 }}>
          {controls}
        </MoreBelow>
      ) : <View style={{ padding: 14, gap: 12 }}>{controls}</View>}
    </View>
  );
}

// A reading above the picture, so long words never cover the art. The scene's
// spoken label already has it.
export function Reading({ options = [], children }: { options?: readonly string[]; children: string }) {
  const { theme } = useApp();
  if (useStill()) return null;
  return (
    <View aria-hidden importantForAccessibility="no-hide-descendants" style={{ backgroundColor: NIGHT, paddingHorizontal: 16, paddingTop: 9, paddingBottom: 8 }}>
      <Steady testID="lab-reading" options={options} style={{ ...lettering(theme, "strong", theme.size(15), theme.size(20)), color: "#fff" }}>{children}</Steady>
    </View>
  );
}

// A label joins sentences and names with full stops. A sentence that already has
// its own end keeps only that one.
const spokenLabel = (label: string) => label.replace(/([!?])\.(?=\s|$)/g, "$1").replace(/([^.])\.\.(?=\s|$)/g, "$1.");

// `children` is the picture, read aloud as one label. `overlay` holds things to touch.
// A still picture always shows `keep`, the top and height that matter, and as much
// of the rest as fits.
export function Scene({ label, height = 300, keep = [0, height], background, children, overlay }: { label: string; height?: number; keep?: readonly [number, number]; background: string; children: ReactNode; overlay?: ReactNode }) {
  const still = useStill();
  const room = useContext(LabRoomContext);
  const least = useSceneMin();
  const [box, setBox] = useState({ width: 0, height: 0 });
  const full = (box.width * height) / W;
  const k = room ? Math.min(box.width / W, box.height / height) : box.width / W;
  const spill = (scale: number) => (scale > 0 ? Math.max(0, (box.width / scale - W) / 2) : 0);
  if (still) {
    const [top, tall] = keep;
    const fit = Math.min(box.width / W, box.height / tall);
    const y = clamp((box.height - tall * fit) / 2 - top * fit, Math.min(0, box.height - height * fit), 0);
    return (
      <View onLayout={(e) => setBox({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })} style={{ width: "100%", height: "100%", alignItems: "center", overflow: "hidden", backgroundColor: background }}>
        <View testID="lab-still" style={{ width: W * fit, height: "100%" }}>
          <ScaleContext.Provider value={fit}>
            <SpillContext.Provider value={spill(fit)}>
              {fit > 0 ? <View style={{ position: "absolute", left: 0, right: 0, top: y, height: height * fit }}>{children}</View> : null}
            </SpillContext.Provider>
          </ScaleContext.Provider>
        </View>
      </View>
    );
  }
  const picture = (
    <View testID="lab-scene" style={{ width: room ? W * k : "100%", height: room ? height * k : "100%" }}>
      {k > 0 ? (
        <ScaleContext.Provider value={k}>
          <SpillContext.Provider value={spill(k)}>
            <View accessible accessibilityRole="image" accessibilityLabel={spokenLabel(label)} pointerEvents="none" style={{ position: "absolute", left: 0, top: 0, right: 0, bottom: 0 }}>
              {children}
            </View>
            {overlay}
          </SpillContext.Provider>
        </ScaleContext.Provider>
      ) : null}
    </View>
  );
  return (
    <View
      onLayout={(e) => setBox({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })}
      style={{ width: "100%", overflow: "hidden", backgroundColor: background, ...(room ? { ...GIVES_WAY, flexBasis: full || height, minHeight: Math.min(least, full || height), alignItems: "center" as const, justifyContent: "center" as const } : { aspectRatio: W / height }) }}
    >
      {picture}
    </View>
  );
}

export type Motion = { dx?: Num | undefined; dy?: Num | undefined; scale?: Num | number | undefined; scaleX?: Num | undefined; scaleY?: Num | undefined; rotate?: Num | number | undefined; opacity?: Num | number | undefined };

// Scene units in, screen units out.
const scaled = (value: Num, k: number) => interpolate(value, [0, 1], [0, k]);
const degrees = (value: Num) => interpolate(value, [0, 360], ["0deg", "360deg"]);

function motionStyle({ dx, dy, scale, scaleX, scaleY, rotate, opacity }: Motion, k: number) {
  return {
    ...(opacity === undefined ? {} : { opacity }),
    transform: [
      ...(dx ? [{ translateX: scaled(dx, k) }] : []),
      ...(dy ? [{ translateY: scaled(dy, k) }] : []),
      ...(rotate === undefined ? [] : [{ rotate: typeof rotate === "number" ? `${rotate}deg` : degrees(rotate) }]),
      ...(scale === undefined ? [] : [{ scale }]),
      ...(scaleX ? [{ scaleX }] : []),
      ...(scaleY ? [{ scaleY }] : []),
    ],
  };
}

type Box = { x: number; y: number; w: number; h: number };

// A piece of the scene that moves as a whole. Its picture is drawn once.
export function Layer({ x, y, w, h, children, style, ...motion }: Box & Motion & { children?: ReactNode; style?: StyleProp<ViewStyle> }) {
  const k = useScale();
  return (
    <Animated.View pointerEvents="none" style={[{ position: "absolute", left: x * k, top: y * k, width: w * k, height: h * k }, style, motionStyle(motion, k)]}>
      {children}
    </Animated.View>
  );
}

// A drawn layer. `origin` moves the SVG's own zero, so art can be drawn around (0, 0).
export function Art({ x = 0, y = 0, w = W, h = 300, origin = [0, 0], children, ...motion }: Partial<Box> & Motion & { origin?: readonly [number, number]; children: ReactNode }) {
  const reach = useReach(x, w);
  return (
    <Layer x={reach.x} y={y} w={reach.w} h={h} style={{ transformOrigin: reach.middle }} {...motion}>
      <Svg width="100%" height="100%" viewBox={`${origin[0] - reach.left} ${origin[1]} ${reach.w} ${h}`}>
        {children}
      </Svg>
    </Layer>
  );
}

// Text above this size is drawn small, as one layer, and then enlarged. Several
// emojis of 78 or more overflow Android's sheet of colored glyphs and crash the app.
const EMOJI_DRAWN = 48;

// An emoji centred on (x, y).
export function Emoji({ x, y, size, children, ...motion }: { x: number; y: number; size: number; children: string } & Motion) {
  const k = useScale();
  const box = size * 1.5;
  const shown = size * k;
  const drawn = Math.min(shown, EMOJI_DRAWN);
  const text = <Text allowFontScaling={false} style={{ fontSize: drawn, lineHeight: drawn * 1.3, textAlign: "center", color: INK }}>{children}</Text>;
  return (
    <Layer x={x - box / 2} y={y - box / 2} w={box} h={box} style={{ alignItems: "center", justifyContent: "center" }} {...motion}>
      {shown === drawn ? text : <View renderToHardwareTextureAndroid style={{ transform: [{ scale: shown / drawn }] }}>{text}</View>}
    </Layer>
  );
}

// Short words inside the picture. The status line carries the full text.
export function Tag({ x, y, w = 120, align = "center", tone = "light", size = 13, children, ...motion }: { x: number; y: number; w?: number; align?: "left" | "center" | "right"; tone?: "light" | "dark" | "plain"; size?: number; children: string } & Motion) {
  const k = useScale();
  const { theme } = useApp();
  const base = Math.min(theme.size(size), size * 1.35);
  // In a small picture the words stay readable, so they need more of its width.
  // A sample on the Plus page is only half as wide, so there they may be tiny.
  const tiny = useStill() && k < 0.6;
  const text: TextStyle = { ...lettering(theme, "strong", k < 1 ? Math.max(base * k, Math.min(base, tiny ? 9 : 13)) : base * k), color: tone === "light" ? INK : "#fff", textAlign: align };
  const spill = useSpill();
  const room = align === "left" ? W + spill - x - 4 : align === "right" ? x + spill - 4 : W + spill * 2 - 8;
  const wide = k < 1 ? Math.max(w, Math.min(w / k, room)) : w;
  const left = align === "left" ? x : align === "right" ? x - wide : x - wide / 2;
  const items = align === "left" ? "flex-start" : align === "right" ? "flex-end" : "center";
  return (
    <Layer x={wide > w ? clamp(left, 4 - spill, W + spill - 4 - wide) : left} y={y} w={wide} h={0} style={{ height: undefined, alignItems: items }} {...motion}>
      <View style={tone === "plain" ? null : { backgroundColor: tone === "light" ? "rgba(255,255,255,0.92)" : "rgba(20,24,48,0.82)", borderRadius: 12, paddingHorizontal: tiny ? 6 : 9, paddingVertical: tiny ? 1 : 3, borderWidth: theme.highContrast ? 1.5 : 0, borderColor: tone === "light" ? "#000" : "#fff" }}>
        <Text maxFontSizeMultiplier={1.2} style={text}>{children}</Text>
      </View>
    </Layer>
  );
}

export type Point = { readonly x: number; readonly y: number };

// A see-through area that follows one finger, in scene units. `claims` lets a
// touch that misses the object fall through, so the page can still scroll.
export function DragPad({ x = 0, y = 0, w = W, h, claims, onStart, onMove, onEnd, testID, spoken, onAdjust }: {
  x?: number; y?: number; w?: number; h: number;
  claims?: (p: Point) => boolean;
  onStart?: (p: Point) => void;
  onMove: (p: Point) => void;
  onEnd?: (p: Point) => void;
  testID?: string;
  spoken?: { readonly label: string; readonly value: string };
  onAdjust?: (direction: 1 | -1) => void;
}) {
  const k = useScale();
  const grip = useRef({ local: { x: 0, y: 0 }, page: { x: 0, y: 0 } });
  const last = useRef<Point>({ x: 0, y: 0 });
  const at = (e: GestureResponderEvent): Point => {
    const { pageX, pageY } = e.nativeEvent;
    const { local, page } = grip.current;
    return { x: x + (local.x + pageX - page.x) / k, y: y + (local.y + pageY - page.y) / k };
  };
  const grab = (e: GestureResponderEvent) => {
    const { locationX, locationY, pageX, pageY } = e.nativeEvent;
    grip.current = { local: { x: locationX, y: locationY }, page: { x: pageX, y: pageY } };
    return at(e);
  };
  return (
    <View
      testID={testID}
      {...(spoken
        ? {
            accessible: true,
            accessibilityRole: "adjustable" as const,
            accessibilityLabel: spoken.label,
            accessibilityValue: { text: spoken.value },
            accessibilityActions: [{ name: "increment" }, { name: "decrement" }],
            onAccessibilityAction: (e: { nativeEvent: { actionName: string } }) => onAdjust?.(e.nativeEvent.actionName === "increment" ? 1 : -1),
          }
        : { importantForAccessibility: "no" as const })}
      onStartShouldSetResponder={(e) => (claims ? claims(grab(e)) : true)}
      onResponderTerminationRequest={() => false}
      onResponderGrant={(e) => {
        last.current = grab(e);
        (onStart ?? onMove)(last.current);
        return true;
      }}
      onResponderMove={(e) => {
        last.current = at(e);
        onMove(last.current);
      }}
      onResponderRelease={() => onEnd?.(last.current)}
      onResponderTerminate={() => onEnd?.(last.current)}
      style={{ position: "absolute", left: x * k, top: y * k, width: w * k, height: h * k, userSelect: "none" }}
    />
  );
}

// Something to pick up. A tap also counts, so nobody has to drag.
export function Draggable({ x, y, w, h, testID, label, onDrop, onTap, onLift, children, disabled = false }: Box & {
  testID: string; label: string; children: ReactNode; disabled?: boolean;
  onDrop: (p: Point) => boolean;
  onTap: () => void;
  onLift?: (lifted: boolean) => void;
}) {
  const k = useScale();
  const [pan] = useState(() => new Animated.ValueXY());
  const grow = useValue(1);
  const start = useRef({ x: 0, y: 0, far: false });
  const settle = (dropped: boolean) => {
    onLift?.(false);
    Animated.spring(grow, { toValue: 1, useNativeDriver: NATIVE }).start();
    if (dropped) pan.setValue({ x: 0, y: 0 });
    else Animated.spring(pan, { toValue: { x: 0, y: 0 }, friction: 5, useNativeDriver: NATIVE }).start();
  };
  return (
    <Animated.View
      testID={testID}
      accessible
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      accessibilityActions={[{ name: "activate" }]}
      onAccessibilityAction={() => !disabled && onTap()}
      onStartShouldSetResponder={() => !disabled}
      onResponderTerminationRequest={() => false}
      onResponderGrant={(e) => {
        start.current = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY, far: false };
        onLift?.(true);
        Animated.spring(grow, { toValue: 1.2, useNativeDriver: NATIVE }).start();
        return true;
      }}
      onResponderMove={(e) => {
        const dx = e.nativeEvent.pageX - start.current.x;
        const dy = e.nativeEvent.pageY - start.current.y;
        if (Math.hypot(dx, dy) > 8) start.current.far = true;
        pan.setValue({ x: dx, y: dy });
      }}
      onResponderRelease={(e) => {
        if (!start.current.far) {
          settle(true);
          onTap();
          return;
        }
        const dropped = onDrop({
          x: x + w / 2 + (e.nativeEvent.pageX - start.current.x) / k,
          y: y + h / 2 + (e.nativeEvent.pageY - start.current.y) / k,
        });
        settle(dropped);
      }}
      onResponderTerminate={() => settle(false)}
      style={{ position: "absolute", left: x * k, top: y * k, width: w * k, height: h * k, minWidth: MIN_TOUCH, minHeight: MIN_TOUCH, alignItems: "center", justifyContent: "center", opacity: disabled ? 0.35 : 1, transform: [{ translateX: pan.x }, { translateY: pan.y }, { scale: grow }] }}
    >
      {children}
    </Animated.View>
  );
}

export function LabButton({ label, icon, onPress, onHold, testID, fill, selected, half = false, small = half, disabled = false, spoken }: {
  label: string; onPress: () => void; testID: string; icon?: string; fill?: string; selected?: boolean; disabled?: boolean; spoken?: string;
  // Two to a row, with smaller words.
  half?: boolean;
  // Smaller words, so more buttons share a row.
  small?: boolean;
  // Repeats while the finger stays down.
  onHold?: () => void;
}) {
  const { theme } = useApp();
  const { palette, highContrast } = theme;
  const { fits } = useSnug();
  const words = theme.size(small ? 14 : 16);
  const hold = useHold(onHold ?? onPress);
  // Fading a button makes its words unreadable, so a disabled one goes plain and dashed.
  const colour = disabled ? palette.paper : (fill ?? palette.paper);
  const { stop } = hold;
  useEffect(() => {
    if (disabled) stop();
  }, [disabled, stop]);
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={spoken ?? label}
      accessibilityState={{ disabled, ...(selected === undefined ? {} : { selected }) }}
      disabled={disabled}
      onPress={onPress}
      {...(onHold ? { onPressIn: hold.start, onPressOut: hold.stop } : {})}
      style={({ pressed }) => ({
        flexGrow: 1, ...(half ? { flexBasis: "46%" as const } : {}), maxWidth: "100%", minHeight: fits ? MIN_TOUCH : 52, minWidth: 52, paddingHorizontal: small ? 8 : 12, paddingVertical: fits ? 5 : 8, borderRadius: 18, gap: small ? 5 : 8,
        flexDirection: "row", alignItems: "center", justifyContent: "center",
        backgroundColor: colour,
        borderWidth: selected || highContrast ? 3 : 1,
        borderStyle: disabled ? "dashed" : "solid",
        borderColor: selected ? palette.ink : disabled ? palette.muted : palette.line,
        transform: [{ scale: pressed ? 0.93 : 1 }],
      })}
    >
      {icon ? <Text allowFontScaling={false} style={{ fontSize: 24, lineHeight: 30, opacity: disabled ? 0.45 : 1 }}>{icon}</Text> : null}
      {label ? <Text style={{ ...lettering(theme, "title", words, Math.ceil(words * 1.25)), flexShrink: 1, color: disabled ? palette.muted : inkOn(colour), textAlign: "center" }}>{label}</Text> : null}
    </Pressable>
  );
}

export function Row({ children }: { children: ReactNode }) {
  const { short } = useSnug();
  return <View style={{ flexDirection: "row", flexWrap: "wrap", columnGap: 8, rowGap: short ? 5 : 8 }}>{children}</View>;
}

// Drag the knob, tap the track, or use the two buttons.
export function Slider({ id, name, icon, value, text, widestText = text, min, max, step, onChange, accent, locale, disabled = false, colorAt }: {
  id: string; name: string; icon?: string; value: number; text: string; widestText?: string; min: number; max: number; step: number;
  onChange: (value: number) => void; accent: string; locale: Locale; disabled?: boolean;
  colorAt?: ((value: number) => string) | undefined;
}) {
  const { theme } = useApp();
  const { palette, highContrast } = theme;
  const [width, setWidth] = useState(0);
  const knob = useValue(0);
  const dragging = useRef(false);
  const grip = useRef({ local: 0, page: 0 });
  const travel = Math.max(1, width - MIN_TOUCH);
  const share = (value - min) / (max - min);
  useEffect(() => {
    if (!dragging.current) Animated.spring(knob, { toValue: share, friction: 8, tension: 90, useNativeDriver: NATIVE }).start();
  }, [share, knob]);
  const move = (page: number) => {
    const part = clamp((grip.current.local + page - grip.current.page - MIN_TOUCH / 2) / travel, 0, 1);
    knob.setValue(part);
    const next = snap(min + part * (max - min), min, max, step);
    if (next === value) return;
    buzz(6);
    onChange(next);
  };
  const nudge = (direction: 1 | -1) => onChange(snap(value + direction * step, min, max, step));
  const release = () => {
    dragging.current = false;
    Animated.spring(knob, { toValue: share, friction: 8, useNativeDriver: NATIVE }).start();
  };
  const x = mapTo(knob, [0, 1], [0, travel]);
  // On the play screen the words sit between the two buttons, above the track.
  // On a low screen they are smaller too, so name and value share one line.
  const { tight, short } = useSnug();
  const size = short ? 30 : tight ? 34 : 40;
  // A long name needs the whole width, or its value would take a second line.
  const between = tight && !(short && name.length + widestText.length > 24);
  const line = short ? theme.size(18) : undefined;
  const valueLetters = lettering(theme, "strong", theme.size(short ? 14 : 15), line);
  const words = (
    <View pointerEvents="none" style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", columnGap: short ? 6 : 12 }}>
      <Text style={{ ...lettering(theme, "strong", theme.size(short ? 13 : tight ? 14 : 15), line), color: palette.ink, flexShrink: 1 }}>{icon ? `${icon} ${name}` : name}</Text>
      <View style={{ marginLeft: "auto" }}>
        <Text aria-hidden importantForAccessibility="no" style={{ ...valueLetters, paddingTop: 0, height: 0, opacity: 0 }}>{widestText}</Text>
        <Text testID={`${id}-value`} style={{ ...valueLetters, color: palette.ink, textAlign: "right" }}>{text}</Text>
      </View>
    </View>
  );
  const track = (
    <View
      testID={id}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={name}
      accessibilityValue={{ text }}
      accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
      onAccessibilityAction={(e) => nudge(e.nativeEvent.actionName === "increment" ? 1 : -1)}
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
      onStartShouldSetResponder={() => !disabled}
      onResponderTerminationRequest={() => false}
      onResponderGrant={(e) => {
        dragging.current = true;
        grip.current = { local: e.nativeEvent.locationX, page: e.nativeEvent.pageX };
        move(e.nativeEvent.pageX);
        return true;
      }}
      onResponderMove={(e) => move(e.nativeEvent.pageX)}
      onResponderRelease={release}
      onResponderTerminate={release}
      style={{ ...(between ? { marginTop: short ? -9 : -8 } : { flex: 1 }), height: MIN_TOUCH, justifyContent: "center", opacity: disabled ? 0.45 : 1 }}
    >
      <View pointerEvents="none" style={{ height: 14, marginHorizontal: 10, borderRadius: 7, backgroundColor: highContrast ? palette.card : palette.line, overflow: "hidden", borderWidth: highContrast ? 2 : 0, borderColor: palette.line }}>
        {colorAt ? (
          <View style={{ flex: 1, flexDirection: "row" }}>
            {Array.from({ length: 24 }, (_, i) => <View key={i} style={{ flex: 1, backgroundColor: colorAt(min + ((i + 0.5) / 24) * (max - min)) }} />)}
          </View>
        ) : <Animated.View style={{ position: "absolute", left: -width, width, top: 0, bottom: 0, backgroundColor: highContrast ? "#000" : accent, transform: [{ translateX: Animated.add(x, 14) }] }} />}
      </View>
      <Animated.View pointerEvents="none" style={{ position: "absolute", left: (MIN_TOUCH - size) / 2, top: (MIN_TOUCH - size) / 2, width: size, height: size, borderRadius: size / 2, backgroundColor: colorAt ? colorAt(value) : "#fff", borderWidth: 5, borderColor: highContrast ? "#000" : accent, elevation: 3, transform: [{ translateX: x }] }} />
    </View>
  );
  return (
    <View style={{ gap: short ? 0 : 2 }}>
      {between ? null : words}
      <View style={{ flexDirection: "row", alignItems: between ? "flex-end" : "center", gap: 6 }}>
        <Nudge id={`${id}-minus`} sign="−" spoken={`${name}: ${say(locale, "less", "giảm")}`} disabled={disabled || value <= min} onPress={() => nudge(-1)} />
        {between ? <View style={{ flex: 1 }}>{words}{track}</View> : track}
        <Nudge id={`${id}-plus`} sign="+" spoken={`${name}: ${say(locale, "more", "tăng")}`} disabled={disabled || value >= max} onPress={() => nudge(1)} />
      </View>
    </View>
  );
}

export function Nudge({ id, sign, spoken, disabled, onPress }: { id: string; sign: string; spoken: string; disabled: boolean; onPress: () => void }) {
  const { theme } = useApp();
  const { palette, highContrast } = theme;
  const hold = useHold(onPress);
  const { stop } = hold;
  useEffect(() => {
    if (disabled) stop();
  }, [disabled, stop]);
  return (
    <Pressable
      testID={id}
      accessibilityRole="button"
      accessibilityLabel={spoken}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      onPressIn={hold.start}
      onPressOut={hold.stop}
      style={({ pressed }) => ({ width: MIN_TOUCH, height: MIN_TOUCH, borderRadius: 16, alignItems: "center", justifyContent: "center", backgroundColor: palette.paper, borderWidth: highContrast ? 2 : 1, borderStyle: disabled ? "dashed" : "solid", borderColor: disabled ? palette.muted : palette.line, transform: [{ scale: pressed ? 0.9 : 1 }] })}
    >
      <Text allowFontScaling={false} style={{ ...theme.face("strong"), color: disabled ? palette.muted : palette.ink, fontSize: 26, lineHeight: 30 }}>{sign}</Text>
    </Pressable>
  );
}

// Bursts once each time `on` turns true: droplets, dust or sparks.
export function Burst({ x, y, on, colors, reach = 60, size = 9, count = 10 }: { x: number; y: number; on: boolean; colors: readonly string[]; reach?: number; size?: number; count?: number }) {
  const fly = useValue(1);
  useEffect(() => {
    if (!on) return;
    fly.setValue(0);
    const run = Animated.timing(fly, { toValue: 1, duration: 750, useNativeDriver: NATIVE });
    run.start();
    return () => run.stop();
  }, [on, fly]);
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const angle = Math.PI * (0.08 + (0.84 * i) / (count - 1));
        const far = reach * (0.6 + ((i * 7) % 5) / 10);
        const s = size * (0.7 + ((i * 3) % 4) / 6);
        return (
          <Layer
            key={i} x={x - s / 2} y={y - s / 2} w={s} h={s}
            style={{ borderRadius: 99, backgroundColor: colors[i % colors.length] }}
            dx={mapTo(fly, [0, 1], [0, Math.cos(angle) * far])}
            dy={mapTo(fly, [0, 0.45, 1], [0, -Math.sin(angle) * far, 24])}
            opacity={mapTo(fly, [0, 0.05, 0.7, 1], [0, 1, 1, 0])}
          />
        );
      })}
    </>
  );
}
