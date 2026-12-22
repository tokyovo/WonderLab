import { FONT_SCALE_VALUES, type DepthLevel, type FontScale, type WonderColor } from "@wonderlab/shared";

// Warm cream paper with bright accents by default, and a calm high-contrast
// variant that keeps the same roles with stronger ink.
export type Palette = {
  readonly paper: string;
  readonly card: string;
  readonly ink: string;
  readonly muted: string;
  readonly line: string;
  readonly brand: string;
  readonly onBrand: string;
  readonly ok: string;
  readonly bad: string;
  // The one loud color: the main action, always with sunInk on it.
  readonly sun: string;
  readonly sunInk: string;
  readonly depth: Readonly<Record<DepthLevel, string>>;
};

const CALM: Palette = {
  paper: "#FFF6E5",
  card: "#FFFFFF",
  ink: "#231C3D",
  muted: "#615875",
  line: "#EBDCC2",
  brand: "#3A3FB0",
  onBrand: "#FFFFFF",
  ok: "#1B6E4C",
  bad: "#A33A12",
  sun: "#FFC93C",
  sunInk: "#231C3D",
  depth: { kids: "#B8502F", explorer: "#1F7A6F", adult: "#3D5A80", deep_dive: "#6D597A" },
};

const HIGH_CONTRAST: Palette = {
  paper: "#FFFFFF",
  card: "#FFFFFF",
  ink: "#000000",
  muted: "#1A1A1A",
  line: "#000000",
  brand: "#00264D",
  onBrand: "#FFFFFF",
  ok: "#004D2C",
  bad: "#7A1500",
  sun: "#FFE27A",
  sunInk: "#000000",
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

export type Theme = {
  readonly palette: Palette;
  readonly highContrast: boolean;
  // Multiplies every text size; A / A+ / A++ come from the shared scale table.
  readonly size: (base: number) => number;
  readonly world: (color: WonderColor) => World;
};

export function createTheme(options: { highContrast: boolean; fontScale: FontScale }): Theme {
  const factor = FONT_SCALE_VALUES[options.fontScale];
  const strong: World = { deep: HIGH_CONTRAST.brand, bright: HIGH_CONTRAST.ink, soft: HIGH_CONTRAST.paper };
  return {
    palette: options.highContrast ? HIGH_CONTRAST : CALM,
    highContrast: options.highContrast,
    size: (base) => Math.round(base * factor),
    world: (color) => (options.highContrast ? strong : WORLDS[color]),
  };
}

export const SPACE = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 } as const;
export const RADIUS = { sm: 14, md: 22, pill: 999 } as const;
export const MIN_TOUCH = 48;
