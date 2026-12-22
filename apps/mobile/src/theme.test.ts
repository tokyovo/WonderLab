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
  const theme = createTheme({ highContrast, fontScale: "a" });
  const { palette } = theme;

  it("keeps text readable on every surface", () => {
    for (const surface of [palette.paper, palette.card])
      for (const text of [palette.ink, palette.muted, palette.brand, palette.ok, palette.bad])
        expect(contrast(text, surface)).toBeGreaterThanOrEqual(least);
    expect(contrast(palette.sunInk, palette.sun)).toBeGreaterThanOrEqual(least);
    expect(contrast(palette.onBrand, palette.brand)).toBeGreaterThanOrEqual(least);
  });

  it.each(WONDER_COLORS)("keeps text readable in the %s world", (color) => {
    const world = theme.world(color);
    expect(contrast(palette.onBrand, world.deep)).toBeGreaterThanOrEqual(least);
    expect(contrast(world.deep, world.soft)).toBeGreaterThanOrEqual(least);
    expect(contrast(palette.ink, world.soft)).toBeGreaterThanOrEqual(least);
    expect(contrast(palette.muted, world.soft)).toBeGreaterThanOrEqual(least);
  });
});
