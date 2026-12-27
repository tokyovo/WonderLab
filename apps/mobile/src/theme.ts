import { FONT_SCALE_VALUES, type DepthLevel, type FontScale, type WonderColor } from "@wonderlab/shared";

// Warm cream paper with bright accents by default, and a calm high-contrast
// variant that keeps the same roles with stronger ink.
export type Palette = {
  readonly paper: string;
  readonly card: string;
  readonly ink: string;
  readonly muted: string;
  readonly line: string;
  // A sunken strip that holds things to choose from.
  readonly well: string;
  // Small words that name or mark something, such as "New wonder".
  readonly accent: string;
  // The outline of a star, around the sun color.
  readonly star: string;
  readonly brand: string;
  readonly onBrand: string;
  readonly ok: string;
  readonly bad: string;
  // The one loud color: the main action, always with sunInk on it.
  readonly sun: string;
  readonly sunInk: string;
  // The side of the sun button, which makes it stand up.
  readonly sunEdge: string;
  readonly depth: Readonly<Record<DepthLevel, string>>;
};

const CALM: Palette = {
  paper: "#FFF6E5",
  card: "#FFFFFF",
  ink: "#231C3D",
  muted: "#615875",
  line: "#EBDCC2",
  well: "#F3E4C8",
  accent: "#5438B8",
  star: "#B07000",
  brand: "#3A3FB0",
  onBrand: "#FFFFFF",
  ok: "#1B6E4C",
  bad: "#A33A12",
  sun: "#FFC93C",
  sunInk: "#231C3D",
  sunEdge: "#D99A0B",
  depth: { kids: "#B8502F", explorer: "#1F7A6F", adult: "#3D5A80", deep_dive: "#6D597A" },
};

const HIGH_CONTRAST: Palette = {
  paper: "#FFFFFF",
  card: "#FFFFFF",
  ink: "#000000",
  muted: "#1A1A1A",
  line: "#000000",
  well: "#FFFFFF",
  accent: "#00264D",
  star: "#000000",
  brand: "#00264D",
  onBrand: "#FFFFFF",
  ok: "#004D2C",
  bad: "#7A1500",
  sun: "#FFE27A",
  sunInk: "#000000",
  sunEdge: "#000000",
  depth: { kids: "#8A1C00", explorer: "#004D40", adult: "#00264D", deep_dive: "#3B2454" },
};

// Each wonder has a world: a deep color for white text and labels, a bright
// one for decoration only, and a soft one to stand on.
export type World = { readonly deep: string; readonly bright: string; readonly soft: string };

const WORLDS: Record<WonderColor, World> = {
  ocean: { deep: "#0B6786", bright: "#35C2F0", soft: "#E1F5FC" },
  space: { deep: "#5438B8", bright: "#9B7BFF", soft: "#EFEBFF" },
  night: { deep: "#2B3F70", bright: "#7D9BFF", soft: "#E8EDFA" },
  forest: { deep: "#1F6F38", bright: "#5CCB5F", soft: "#E6F7E6" },
  ember: { deep: "#AE3E16", bright: "#FF8A4C", soft: "#FFEDE2" },
  berry: { deep: "#A02560", bright: "#F06BA8", soft: "#FDE8F1" },
  earth: { deep: "#744D2B", bright: "#D9A25F", soft: "#F8EEDD" },
  sky: { deep: "#1D5DB8", bright: "#5FB0FF", soft: "#E4F0FF" },
};

// Each font file is one family. A weight beside a custom family gets a fake
// bold or the phone's font on Android, so a face never carries both.
export type FontFamily = "Nunito-Medium" | "Nunito-Bold" | "Baloo2-Bold" | "Baloo2-ExtraBold";

// text and strong are for reading. title names a thing or a part of a screen,
// and display is for the screen's own name and its main button.
export type Face = "text" | "strong" | "title" | "display";

type FaceSpec = {
  readonly family: FontFamily;
  // When the font files could not be loaded.
  readonly fallback: "400" | "700" | "800";
  readonly line: number;
  // From the font file, in parts of the text size: the line above and below the
  // baseline, and how far the tallest Vietnamese capital reaches.
  readonly up: number;
  readonly down: number;
  readonly reach: number;
};

const FACES: Record<Face, FaceSpec> = {
  text: { family: "Nunito-Medium", fallback: "400", line: 1.46, up: 1.011, down: 0.353, reach: 1.03 },
  strong: { family: "Nunito-Bold", fallback: "700", line: 1.46, up: 1.011, down: 0.353, reach: 1.03 },
  title: { family: "Baloo2-Bold", fallback: "700", line: 1.25, up: 1.078, down: 0.524, reach: 1.031 },
  display: { family: "Baloo2-ExtraBold", fallback: "800", line: 1.25, up: 1.078, down: 0.524, reach: 1.055 },
};

// Android cuts what leaves the text's box, and in a tight line the accents on Ẳ
// and Ệ do. This much padding on top keeps them.
export function accentRoom(face: Face, fontSize: number, lineHeight: number): number {
  const { up, down, reach } = FACES[face];
  const above = fontSize * up + (lineHeight - fontSize * (up + down)) / 2;
  return Math.max(0, Math.ceil(fontSize * reach - above));
}

export type FaceStyle = { readonly fontFamily: FontFamily } | { readonly fontWeight: FaceSpec["fallback"] };
export type TypeStyle = FaceStyle & { readonly fontSize: number; readonly lineHeight: number; readonly paddingTop: number };

export type Surface = {
  readonly backgroundColor: string;
  readonly borderColor: string;
  readonly borderRadius: number;
  readonly borderWidth: number;
  readonly borderBottomWidth: number;
};

export type Theme = {
  readonly palette: Palette;
  readonly highContrast: boolean;
  // Multiplies every text size; A / A+ / A++ come from the shared scale table.
  readonly size: (base: number) => number;
  // The phone's own text size, which React Native applies when it draws. It
  // scales a text's size and line but not its padding.
  readonly phoneScale: number;
  readonly face: (face: Face) => FaceStyle;
  // Everything a Text needs for this face at this size, before scaling.
  readonly type: (face: Face, base: number) => TypeStyle;
  // Paper that lies on the page: a card, a search box, a picture's frame.
  readonly surface: Surface;
  readonly world: (color: WonderColor) => World;
};

export function createTheme(options: { highContrast: boolean; fontScale: FontScale; fonts: boolean; phoneScale: number }): Theme {
  const { highContrast, fonts, phoneScale } = options;
  const factor = FONT_SCALE_VALUES[options.fontScale];
  const palette = highContrast ? HIGH_CONTRAST : CALM;
  const strong: World = { deep: HIGH_CONTRAST.brand, bright: HIGH_CONTRAST.ink, soft: HIGH_CONTRAST.paper };
  const size = (base: number) => Math.round(base * factor);
  const face = (name: Face): FaceStyle => (fonts ? { fontFamily: FACES[name].family } : { fontWeight: FACES[name].fallback });
  return {
    palette,
    highContrast,
    size,
    phoneScale,
    face,
    type: (name, base) => {
      const fontSize = size(base);
      const lineHeight = Math.ceil(fontSize * FACES[name].line);
      return { ...face(name), fontSize, lineHeight, paddingTop: accentRoom(name, fontSize * phoneScale, lineHeight * phoneScale) };
    },
    surface: {
      backgroundColor: palette.card,
      borderColor: palette.line,
      borderRadius: RADIUS.md,
      borderWidth: highContrast ? 2 : 0,
      borderBottomWidth: 2,
    },
    world: (color) => (highContrast ? strong : WORLDS[color]),
  };
}

// The five sizes of words, before the reader's own scale. `small` labels and
// counts, `body` explains, `large` is what a child reads in play and the name of
// a thing, `title` names a part of a screen, and `display` the screen itself.
export const TEXT = { small: 14, body: 16, large: 19, title: 22, display: 32 } as const;
export type TextSize = keyof typeof TEXT;

// A size made smaller to fit its place, which only the two functions that
// measure a place can give: headingFor and atMost.
export type Fitted = number & { readonly __fitted: true };

// The two largest sizes need less help from A++ than reading text does. Past
// these, a name takes four lines and a button two.
export const LARGEST = { display: 40, button: 35 } as const;

// A named size that stops growing at `points` on the screen.
export const atMost = (theme: Theme, size: TextSize, points: number) => Math.min(TEXT[size], (points * TEXT[size]) / theme.size(TEXT[size])) as Fitted;

// Steps of 4. Things that belong together are sm or md apart, and groups xl.
export const SPACE = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const RADIUS = { sm: 14, md: 20, pill: 999 } as const;
export const MIN_TOUCH = 48;
// Wider than this, lines get too long to read, so the page stays in the middle.
export const PAGE_WIDTH = 720;
