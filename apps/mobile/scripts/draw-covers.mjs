// Draws every topic's picture once as a small WebP for cards, and writes
// src/covers.ts. An SVG makes about 50 native views on Android and a cover makes
// one. Rerun after a drawing changes: `pnpm --filter @wonderlab/mobile covers`.
import { Buffer } from "node:buffer";
import { createHash } from "node:crypto";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";
import { TOPICS } from "../../../packages/shared/src/index.ts";

// Twice the drawing's own 320 by 200, which stays sharp on a 3x phone.
const WIDTH = 640;
const HEIGHT = 400;
const QUALITY = 0.85;

const out = new URL("../assets/covers/", import.meta.url);
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
let bytes = 0;
try {
  const page = await browser.newPage();
  for (const { slug, illustrationSvg } of TOPICS) {
    const url = await page.evaluate(
      async ({ svg, width, height, quality }) => {
        const image = document.createElement("img");
        image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.replace("<svg", `<svg width="${width}" height="${height}"`))}`;
        await image.decode();
        const canvas = Object.assign(document.createElement("canvas"), { width, height });
        canvas.getContext("2d").drawImage(image, 0, 0, width, height);
        return canvas.toDataURL("image/webp", quality);
      },
      { svg: illustrationSvg, width: WIDTH, height: HEIGHT, quality: QUALITY },
    );
    if (!url.startsWith("data:image/webp;base64,")) throw new Error(`${slug}: this browser cannot write WebP`);
    const webp = Buffer.from(url.slice(url.indexOf(",") + 1), "base64");
    bytes += webp.length;
    writeFileSync(new URL(`${slug}.webp`, out), webp);
  }
} finally {
  await browser.close();
}

const drawnFrom = Object.fromEntries(TOPICS.map(({ slug, illustrationSvg }) => [slug, createHash("sha256").update(illustrationSvg).digest("hex").slice(0, 16)]));
writeFileSync(new URL("drawn-from.json", out), `${JSON.stringify(drawnFrom, null, 2)}\n`);

const name = (slug) => slug.replace(/-(\w)/g, (_, letter) => letter.toUpperCase());
writeFileSync(
  new URL("../src/covers.ts", import.meta.url),
  `// Written by scripts/draw-covers.mjs. Do not edit.
${TOPICS.map(({ slug }) => `import ${name(slug)} from "../assets/covers/${slug}.webp";`).join("\n")}

export const COVERS: Readonly<Record<string, number>> = {
${TOPICS.map(({ slug }) => `  "${slug}": ${name(slug)},`).join("\n")}
};
`,
);
console.log(`${TOPICS.length} covers, ${Math.round(bytes / 1024)} KB`);
