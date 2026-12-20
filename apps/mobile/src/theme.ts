import { FONT_SCALE_VALUES, type DepthLevel, type FontScale } from "@wonderlab/shared";

// Palette from apps/web/src/styles.css: warm paper by default, and a calm
// high-contrast variant that keeps the same roles with stronger ink.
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
  readonly depth: Readonly<Record<DepthLevel, string>>;
};

const CALM: Palette = {
  paper: "#F6F0E6",
  card: "#FFFAF3",
  ink: "#241C15",
  muted: "#6D6258",
  line: "#E4D8C8",
  brand: "#243E73",
  onBrand: "#F6F0E6",
  ok: "#1E6B4F",
  bad: "#9A3412",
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
  depth: { kids: "#8A1C00", explorer: "#004D40", adult: "#00264D", deep_dive: "#3B2454" },
};

export type Theme = {
  readonly palette: Palette;
  readonly highContrast: boolean;
  // Multiplies every text size; A / A+ / A++ come from the shared scale table.
  readonly size: (base: number) => number;
};

export function createTheme(options: { highContrast: boolean; fontScale: FontScale }): Theme {
  const factor = FONT_SCALE_VALUES[options.fontScale];
  return {
    palette: options.highContrast ? HIGH_CONTRAST : CALM,
    highContrast: options.highContrast,
    size: (base) => Math.round(base * factor),
  };
}

export const SPACE = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 } as const;
export const RADIUS = { sm: 10, md: 16, pill: 999 } as const;
export const MIN_TOUCH = 48;
