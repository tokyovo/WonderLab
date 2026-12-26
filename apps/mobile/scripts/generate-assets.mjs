// Renders every picture of the app icon, a W reaching for a star, from the SVG
// files in scripts/icon: for the app, the website and Google Play. Run it after
// changing one of them: `pnpm --filter @wonderlab/mobile assets`.
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";

const root = new URL("../../../", import.meta.url);
const source = (name) => new URL(`icon/${name}.svg`, import.meta.url);

// The website's icon has a little more room, since a launcher may cut it round.
const ROOMY = "14 14 80 80";

const ASSETS = [
  { from: "store", to: "apps/mobile/assets/icon.png", size: 1024 },
  { from: "foreground", to: "apps/mobile/assets/adaptive-icon.png", size: 1024 },
  { from: "background", to: "apps/mobile/assets/adaptive-background.png", size: 1024 },
  { from: "mono", to: "apps/mobile/assets/adaptive-mono.png", size: 1024 },
  { from: "splash", to: "apps/mobile/assets/splash-icon.png", size: 1024 },
  { from: "store", to: "apps/web/public/icon-192.png", size: 192, box: ROOMY },
  { from: "store", to: "apps/web/public/icon-512.png", size: 512, box: ROOMY },
  { from: "store", to: "docs/play-store/app-icon-512.png", size: 512 },
];

const browser = await chromium.launch();
try {
  for (const { from, to, size, box } of ASSETS) {
    const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
    const svg = readFileSync(source(from), "utf8").replace(/<svg [^>]*>/, (tag) => {
      const bare = tag.replace(/ (width|height)="[^"]*"/g, "").replace("<svg", `<svg width="${size}" height="${size}"`);
      return box ? bare.replace(/viewBox="[^"]*"/, `viewBox="${box}"`) : bare;
    });
    await page.setContent(`<body style="margin:0;background:transparent">${svg}</body>`);
    writeFileSync(new URL(to, root), await page.screenshot({ omitBackground: true }));
    await page.close();
    console.log(`wrote ${to} ${size}x${size}`);
  }
} finally {
  await browser.close();
}
copyFileSync(source("store"), new URL("apps/web/public/favicon.svg", root));
