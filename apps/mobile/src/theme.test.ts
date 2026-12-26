import { WONDER_COLORS } from "@wonderlab/shared";
import { describe, expect, it } from "vitest";
import { createTheme } from "./theme.ts";

function luminance(hex: string): number {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((at) => {
    const value = parseInt(hex.slice(at, at + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [low = 0, high = 0] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}

describe.each([
  { highContrast: false, least: 4.5 },
  { highContrast: true, least: 7 },
])("theme with high contrast $highContrast", ({ highContrast, least }) => {
  const theme = createTheme({ highContrast, fontScale: "a", fonts: true, phoneScale: 1 });
  const { palette } = theme;

  it("keeps text readable on every surface", () => {
    for (const surface of [palette.paper, palette.card])
      for (const text of [palette.ink, palette.muted, palette.brand, palette.ok, palette.bad])
        expect(contrast(text, surface)).toBeGreaterThanOrEqual(least);
    expect(contrast(palette.sunInk, palette.sun)).toBeGreaterThanOrEqual(least);
    expect(contrast(palette.onBrand, palette.brand)).toBeGreaterThanOrEqual(least);
    for (const surface of [palette.paper, palette.card]) expect(contrast(palette.accent, surface)).toBeGreaterThanOrEqual(least);
    for (const text of [palette.ink, palette.muted]) expect(contrast(text, palette.well)).toBeGreaterThanOrEqual(least);
  });

  it("keeps stars visible on every surface", () => {
    const worlds = WONDER_COLORS.map((color) => theme.world(color).soft);
    for (const surface of [palette.paper, palette.card, palette.well, ...worlds]) expect(contrast(palette.star, surface)).toBeGreaterThanOrEqual(3);
  });

  it.each(WONDER_COLORS)("keeps text readable in the %s world", (color) => {
    const world = theme.world(color);
    expect(contrast(palette.onBrand, world.deep)).toBeGreaterThanOrEqual(least);
    expect(contrast(world.deep, world.soft)).toBeGreaterThanOrEqual(least);
    expect(contrast(palette.ink, world.soft)).toBeGreaterThanOrEqual(least);
    expect(contrast(palette.muted, world.soft)).toBeGreaterThanOrEqual(least);
  });
});

describe("type", () => {
  const FACES = ["text", "strong", "title", "display"] as const;

  it.each(FACES)("never puts a weight beside the %s family", (face) => {
    const style = createTheme({ highContrast: false, fontScale: "a", fonts: true, phoneScale: 1 }).type(face, 16);
    expect(style).toHaveProperty("fontFamily");
    expect(style).not.toHaveProperty("fontWeight");
  });

  it.each(FACES)("falls back to the phone's font for %s when the files did not load", (face) => {
    const style = createTheme({ highContrast: false, fontScale: "a", fonts: false, phoneScale: 1 }).type(face, 16);
    expect(style).toHaveProperty("fontWeight");
    expect(style).not.toHaveProperty("fontFamily");
  });

  // From the font files, in parts of the text size: the line above and below
  // the baseline, and how far the tallest Vietnamese capital reaches.
  it.each([
    { face: "text", up: 1.011, down: 0.353, reach: 1.03 },
    { face: "strong", up: 1.011, down: 0.353, reach: 1.03 },
    { face: "title", up: 1.078, down: 0.524, reach: 1.031 },
    { face: "display", up: 1.078, down: 0.524, reach: 1.055 },
  ] as const)("has room for the accents of $face at every size", ({ face, up, down, reach }) => {
    for (const phoneScale of [1, 1.3, 2])
      for (const fontScale of ["a", "aplus", "aplusplus"] as const)
        for (const base of [12, 14, 16, 19, 22, 32]) {
          const style = createTheme({ highContrast: false, fontScale, fonts: true, phoneScale }).type(face, base);
          // What the phone draws. It leaves the padding as it is.
          const size = style.fontSize * phoneScale;
          const line = style.lineHeight * phoneScale;
          const above = style.paddingTop + size * up + (line - size * (up + down)) / 2;
          expect(above).toBeGreaterThanOrEqual(size * reach);
        }
  });
});
