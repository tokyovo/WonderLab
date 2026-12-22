// Wins all three missions of every wonder through the lab's own buttons, in a
// browser build of the labs, and takes a picture of each finished lab.
//
// Usage: node apps/mobile/scripts/play-labs/index.mjs [part of a slug | engine] [--out folder]
// Exit code 1 if any wonder fails. The first run downloads the browser version
// of React Native into a copy of the repo in the temp folder; the repo itself
// is not changed. Needs rsync, and once: npx playwright install chromium
import { execFileSync } from "node:child_process";
import { createReadStream, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join, resolve } from "node:path";
import { chromium } from "playwright";
import { win } from "./moves.mjs";

const args = process.argv.slice(2);
const outAt = args.indexOf("--out");
const [outFolder] = outAt < 0 ? [] : args.splice(outAt, 2).slice(1);
const only = args[0];
const REPO = new URL("../../../../", import.meta.url).pathname;
const COPY = join(tmpdir(), `wonderlab-play-labs-${process.getuid?.() ?? 0}`);
const APP = join(COPY, "apps/mobile");
const SITE = join(COPY, "site");
const SHOTS = resolve(outFolder ?? join(COPY, "shots"));
const WEB = { "@expo/metro-runtime": "~58.0.19", "react-dom": "19.3.0", "react-native-web": "^0.22.0" };

const run = (command, commandArgs, cwd) => execFileSync(command, commandArgs, { cwd, stdio: ["ignore", "ignore", "inherit"], env: { ...process.env, CI: "1" } });
const edit = (path, change) => {
  const json = JSON.parse(readFileSync(path, "utf8"));
  change(json);
  writeFileSync(path, JSON.stringify(json, null, 2));
};

function build() {
  mkdirSync(COPY, { recursive: true });
  run("rsync", ["-a", "--delete", "--exclude=node_modules", "--exclude=.git", "--exclude=dist", "--exclude=.expo", "--exclude=/site", "--exclude=/shots", "--exclude=/installed.txt", REPO, COPY]);
  // The server and the website are not needed, and would slow the install down.
  for (const name of ["api", "web"]) rmSync(join(COPY, "apps", name), { recursive: true, force: true });
  edit(join(APP, "package.json"), (json) => Object.assign(json.dependencies, WEB));
  edit(join(APP, "app.json"), ({ expo }) => Object.assign(expo, { platforms: ["web"], web: { output: "single", bundler: "metro" } }));
  // Play Billing and sound have no place here, and the lab is the only screen.
  writeFileSync(join(APP, "src/plus-store.ts"), 'export const playStoreClient: any = { connect: async () => { throw new Error("no store"); }, loadPrice: async () => null, queryPurchases: async () => [], buy: async () => {}, acknowledge: async () => {}, subscribe: () => () => {}, disconnect: async () => {} };\n');
  writeFileSync(join(APP, "src/sound.ts"), 'export type SoundName = "tap" | "win" | "badge";\nexport function playSound(_name: SoundName) {}\n');
  rmSync(join(APP, "src/app"), { recursive: true, force: true });
  mkdirSync(join(APP, "src/app"));
  writeFileSync(join(APP, "src/app/_layout.tsx"), 'import { Slot } from "expo-router";\nimport { AppProvider } from "../app-provider.tsx";\nexport default () => <AppProvider><Slot /></AppProvider>;\n');
  writeFileSync(join(APP, "src/app/index.tsx"), readFileSync(new URL("preview.txt", import.meta.url)));

  const wanted = ["package.json", "apps/mobile/package.json", "packages/shared/package.json"].map((file) => readFileSync(join(COPY, file), "utf8")).join("\n");
  const stamp = join(COPY, "installed.txt");
  if (!existsSync(stamp) || readFileSync(stamp, "utf8") !== wanted) {
    console.log("Installing the browser build (first run or changed packages)");
    const { packageManager } = JSON.parse(readFileSync(join(REPO, "package.json"), "utf8"));
    run("npx", ["-y", packageManager, "install", "--no-frozen-lockfile", "--prefer-offline"], COPY);
    writeFileSync(stamp, wanted);
  }
  console.log("Building");
  run(join(APP, "node_modules/.bin/expo"), ["export", "--platform", "web", "--output-dir", SITE], APP);
}

const TYPES = { ".js": "text/javascript", ".html": "text/html", ".css": "text/css" };
const server = createServer((request, response) => {
  const path = join(SITE, decodeURIComponent(new URL(request.url, "http://x").pathname));
  const file = existsSync(path) && statSync(path).isFile() ? path : join(SITE, "index.html");
  response.setHeader("content-type", TYPES[extname(file)] ?? "application/octet-stream");
  createReadStream(file).pipe(response);
});

// Every other wonder is in Vietnamese at the largest text. Some also use high
// contrast or reduced motion.
async function open(browser, url, slug, n) {
  const vietnamese = n % 2 === 1;
  const context = await browser.newContext({ viewport: { width: 360, height: vietnamese ? 1300 : 820 }, deviceScaleFactor: 1.5, reducedMotion: n % 5 === 4 ? "reduce" : "no-preference" });
  const locale = vietnamese ? "vi" : "en";
  const prefs = { readingMode: locale, locale, level: "kids", fontScale: vietnamese ? "aplusplus" : "a", highContrast: n % 4 === 3, narrationRate: 1 };
  await context.addInitScript((saved) => globalThis.localStorage.setItem("wonderlab.state.v1", saved), JSON.stringify({ prefs }));
  await context.route((to) => to.hostname !== "127.0.0.1", (route) => route.abort());
  const page = await context.newPage();
  page.setDefaultTimeout(15_000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" && !message.text().includes("Failed to load resource")) errors.push(message.text());
  });
  await page.goto(slug ? `${url}/?s=${slug}` : url);
  return { page, errors, locale };
}

async function play(browser, url, slug, n) {
  const { page, errors, locale } = await open(browser, url, slug, n);
  const problems = [];
  try {
    await page.getByTestId("lab-status").waitFor();
    const lab = await page.evaluate(() => globalThis.lab);
    let now;
    for (const mission of lab.wins.keys()) {
      if (!lab.wins[mission]) {
        problems.push(`mission ${mission + 1} cannot be won`);
        continue;
      }
      now = await win(page, lab, mission, now);
      const won = (await page.getByTestId("won").innerText()).split(",");
      if (!won.includes(String(mission))) problems.push(`mission ${mission + 1} did not count: ${JSON.stringify(now)}`);
      if (new Set(won).size !== won.length) problems.push(`a mission fired twice: ${won}`);
    }
    await page.screenshot({ path: join(SHOTS, `${slug}-${locale}.png`) });
    const wide = await page.evaluate(() => {
      const card = document.querySelector("[data-testid=lab-scene]").parentElement;
      const edge = card.getBoundingClientRect();
      const outside = (element) => {
        const box = element.getBoundingClientRect();
        return box.width > 0 && element.textContent && (box.right > edge.right + 1 || box.left < edge.left - 1);
      };
      return [...card.children[1].querySelectorAll("*")].filter(outside).map((element) => element.textContent.slice(0, 40));
    });
    if (wide.length) problems.push(`runs off the card: ${wide[0]}`);
  } catch (error) {
    problems.push(error.message.split("\n").slice(0, 4).join(" "));
  }
  if (errors.length) problems.push(`error: ${errors[0].slice(0, 200)}`);
  await page.context().close();
  return problems.map((problem) => `${slug} (${locale}): ${problem}`);
}

build();
mkdirSync(SHOTS, { recursive: true });
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const url = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
try {
  const first = await open(browser, url, undefined, 0);
  await first.page.getByTestId("ready").waitFor();
  const all = await first.page.evaluate(() => globalThis.slugs);
  await first.page.context().close();
  const list = all.filter(({ slug, engine }) => !only || slug.includes(only) || engine === only);
  const problems = [];
  let next = 0;
  const worker = async () => {
    while (next < list.length) {
      const n = next++;
      problems.push(...(await play(browser, url, list[n].slug, n)));
    }
  };
  await Promise.all([worker(), worker(), worker()]);
  console.log(`${list.length} wonders played, ${problems.length} problems. Pictures: ${SHOTS}`);
  for (const problem of problems) console.log(`  ${problem}`);
  if (problems.length || !list.length) process.exitCode = 1;
} finally {
  await browser.close();
  server.close();
}
