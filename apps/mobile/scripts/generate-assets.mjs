// Renders the app icon, Android adaptive-icon foreground, and splash icon as
// real PNGs from the WonderLab mark (apps/web/public/favicon.svg). Rerun after
// changing the mark: `pnpm --filter @wonderlab/mobile assets`.
import { mkdirSync, readFileSync } from "node:fs";
import { chromium } from "playwright";

const NAVY = "#243E73";
const CREAM = "#F6F0E6";
// The "W" path from favicon.svg, drawn in a 64x64 box.
const MARK =
  "M14 18h8.2l5.1 20.4L32.6 18h6.2l5.3 20.4L49.2 18H58L47.6 46h-8.1L34.4 26.8 29.2 46h-8.1L14 18z";

const out = new URL("../assets/", import.meta.url);
mkdirSync(out, { recursive: true });

// The W is drawn at x 14..58, y 18..46; shift it so it sits centered.
const centeredMark = (fill) =>
  `<g transform="translate(-4 0)"><path d="${MARK}" fill="${fill}"/></g>`;

const ASSETS = [
  {
    // Full-bleed launcher icon for stores and iOS-style masks.
    file: "icon.png",
    size: 1024,
    background: NAVY,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${NAVY}"/>${centeredMark(CREAM)}</svg>`,
  },
  {
    // Android adaptive foreground: transparent, with the mark inside the
    // central 66% safe zone so any launcher mask keeps it whole.
    file: "adaptive-icon.png",
    size: 1024,
    background: "transparent",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g transform="translate(32 32) scale(0.6) translate(-32 -32)">${centeredMark(CREAM)}</g></svg>`,
  },
  {
    // Splash icon on transparent; app.json supplies the cream background.
    file: "splash-icon.png",
    size: 1024,
    background: "transparent",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="8" y="8" width="48" height="48" rx="12" fill="${NAVY}"/><g transform="translate(32 32) scale(0.62) translate(-32 -32)">${centeredMark(CREAM)}</g></svg>`,
  },
];

const browser = await chromium.launch();
try {
  for (const asset of ASSETS) {
    const page = await browser.newPage({
      viewport: { width: asset.size, height: asset.size },
      deviceScaleFactor: 1,
    });
    await page.setContent(
      `<html><body style="margin:0;background:${asset.background}">` +
        asset.svg.replace("<svg ", `<svg width="${asset.size}" height="${asset.size}" `) +
        "</body></html>",
    );
    const path = new URL(asset.file, out).pathname;
    await page.screenshot({ path, omitBackground: asset.background === "transparent" });
    await page.close();
    const png = readFileSync(path);
    const width = png.readUInt32BE(16);
    const height = png.readUInt32BE(20);
    if (width !== asset.size || height !== asset.size) {
      throw new Error(`${asset.file} is ${width}x${height}, expected ${asset.size}`);
    }
    console.log(`wrote ${asset.file} ${width}x${height}`);
  }
} finally {
  await browser.close();
}
