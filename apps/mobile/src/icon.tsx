import Svg, { Path } from "react-native-svg";
import { useApp } from "./app-provider.tsx";
import type { Palette } from "./theme.ts";

// One family of line icons for controls: 24 by 24, a 2.2 stroke, round ends.
// Emoji are for characters and content, never for a control.
const LINES = {
  home: "M4 11 12 4l8 7v8a1.5 1.5 0 0 1-1.5 1.5H15v-6H9v6H5.5A1.5 1.5 0 0 1 4 19z",
  search: "M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13M16 16l4.5 4.5",
  medal: "M12 9.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11M8.5 10.5 5.5 3.5h4l2.5 5 2.5-5h4l-3 7",
  back: "M14.5 5 8 12l6.5 7",
  next: "M9.5 5 16 12l-6.5 7",
  up: "m6 15 6-6 6 6",
  down: "m6 9.5 6 6 6-6",
  close: "M6 6l12 12M18 6 6 18",
  check: "m5 12.5 5 5 9.5-10.5",
  plus: "M12 5v14M5 12h14",
  star: "m12 4 2.5 5.2 5.5.8-4 4 1 5.7-5-2.7-5 2.7 1-5.7-4-4 5.5-.8z",
  share: "M12 15V4m0 0L8 8m4-4 4 4M5 13v6h14v-6",
  open: "M13 5h6v6M19 5l-8 8M10 6H6v12h12v-4",
  headphones: "M5 14v-2a7 7 0 0 1 14 0v2M5.5 13.5H6a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2h-.5a2 2 0 0 1-2-2v-2.5a2 2 0 0 1 2-2zM18 13.5h.5a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2v-2.5a2 2 0 0 1 2-2z",
  text: "M4 18 8.5 6 13 18M5.5 14h6M15 18l2.7-7 2.8 7M16 16h3.5",
  globe: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M4 12h16M12 4c3 3 3 13 0 16M12 4c-3 3-3 13 0 16",
  sound: "M4 10v4h3.5L12 18V6L7.5 10zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11",
  mute: "M4 10v4h3.5L12 18V6L7.5 10zM16 9.5l5 5M21 9.5l-5 5",
  lock: "M8 11h8a2.5 2.5 0 0 1 2.5 2.5v4A2.5 2.5 0 0 1 16 20H8a2.5 2.5 0 0 1-2.5-2.5v-4A2.5 2.5 0 0 1 8 11zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",
  book: "M12 7C10 5.5 7 5 4 5.5V18c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5.5C17 5 14 5.5 12 7zM12 7v12.5",
  dice: "M7.5 4.5h9a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3zM9 9h.01M15 15h.01M15 9h.01M9 15h.01",
  settings: "M4 8h8M18 8h2M15 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6M4 16h2M12 16h8M9 13a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
  again: "M19 12.5a7 7 0 1 1-2-5.4L19 9M19 4.5V9h-4.5",
  edit: "m5 19 1-4L15.5 5.5l3 3L9 18zM13.5 7.5l3 3",
  trash: "M5 7h14M9.5 7V4.5h5V7M7 7l.8 12.5h8.4L17 7",
  mail: "M5.5 6h13A1.5 1.5 0 0 1 20 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 16.5v-9A1.5 1.5 0 0 1 5.5 6zM4.5 7.5 12 13l7.5-5.5",
  bell: "M6 16.5c1.2-1.3 1.5-3 1.5-6a4.5 4.5 0 0 1 9 0c0 3 .3 4.7 1.5 6zM10.5 19.8h3",
  hint: "M9.5 16.5c0-1.3-.4-2-1.2-2.9a5.5 5.5 0 1 1 7.4 0c-.8.9-1.2 1.6-1.2 2.9zM10.5 20h3",
  flask: "M9 4h6M10.3 4v5.5L5.6 17.8A1.5 1.5 0 0 0 6.9 20h10.2a1.5 1.5 0 0 0 1.3-2.2L13.7 9.5V4M8 14.5h8",
  swap: "M5 9h14l-3.5-3.5M19 15H5l3.5 3.5",
  phone: "M8.5 3.5h7A1.5 1.5 0 0 1 17 5v14a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 7 19V5a1.5 1.5 0 0 1 1.5-1.5zM11 17.5h2",
} as const;

// Shapes that only read as solid.
const SOLIDS = {
  play: "M8 5.5v13l10.5-6.5z",
  stop: "M7.5 7h9v10h-9z",
} as const;

export type IconName = keyof typeof LINES | keyof typeof SOLIDS;

const isSolid = (name: IconName): name is keyof typeof SOLIDS => name in SOLIDS;

export type IconTone = keyof Pick<Palette, "ink" | "muted" | "brand" | "accent" | "ok" | "bad" | "onBrand" | "sunInk">;

// Screen readers skip it, so the control that holds it needs a label of its own.
// `filled` shows that something is on, such as the star of a saved wonder.
export function Icon({ name, size = 24, tone = "ink", filled = false }: { name: IconName; size?: number; tone?: IconTone; filled?: boolean }) {
  const { theme } = useApp();
  const color = theme.palette[tone];
  const solid = isSolid(name);
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden>
      <Path
        d={solid ? SOLIDS[name] : LINES[name]}
        fill={solid || filled ? color : "none"}
        stroke={color}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

const STARS = [0, 1, 2] as const;
// Fuller than the icon, and it fills its box. In a small star the gold needs
// the room, and the outline only has to keep it apart from a pale page.
const STAR = "M12 2.3 15.4 8.3 22.1 9.6 17.4 14.7 18.2 21.5 12 18.6 5.8 21.5 6.6 14.7 1.9 9.6 8.6 8.3z";
const STAR_EDGE = 1.7;

// One star to win, in gold once it is won.
export function GoldStar({ won, size }: { won: boolean; size: number }) {
  const { star, sun } = useApp().theme.palette;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden>
      <Path d={STAR} fill={won ? sun : "none"} stroke={star} strokeWidth={STAR_EDGE} strokeLinejoin="round" />
    </Svg>
  );
}

// Three stars in one drawing. A star not won yet is an outline, so the count
// does not depend on color.
export function StarRow({ stars, size }: { stars: number; size: number }) {
  const { star, sun } = useApp().theme.palette;
  return (
    <Svg width={size * 3} height={size} viewBox="0 0 72 24" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden>
      {STARS.map((at) => (
        <Path key={at} d={STAR} transform={`translate(${at * 24} 0)`} fill={at < stars ? sun : "none"} stroke={star} strokeWidth={STAR_EDGE} strokeLinejoin="round" />
      ))}
    </Svg>
  );
}
