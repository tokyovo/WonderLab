import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { setTimeout as delay } from "node:timers/promises";
import { chromium } from "playwright";

const artifacts = new URL("../artifacts/verify/", import.meta.url);
const cursorArtifacts = "/opt/cursor/artifacts";
mkdirSync(artifacts, { recursive: true });
mkdirSync(cursorArtifacts, { recursive: true });

function run(command, args, cwd = process.cwd()) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd, stdio: "inherit", shell: false });
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${command} ${args.join(" ")} exited ${code}`));
    });
  });
}

async function waitFor(url, attempts = 40) {
  for (let i = 0; i < attempts; i += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // still starting
    }
    await delay(500);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

// Dev servers run in their own process group. `pnpm dev:*` forks vite and
// wrangler/workerd as children, and signalling only the pnpm wrapper left them
// listening on 5173/8787, where the next run reused a stale server.
function start(command, args, cwd) {
  return spawn(command, args, { cwd, stdio: "inherit", shell: false, detached: true });
}

function stop(child) {
  if (!child?.pid) return;
  try {
    process.kill(-child.pid, "SIGTERM");
  } catch {
    // already exited
  }
}

async function shot(page, name) {
  const local = new URL(name, artifacts).pathname;
  await page.screenshot({ path: local });
  await page.screenshot({ path: `${cursorArtifacts}/${name}` });
}

async function assertHeroFillsFrame(page) {
  const metrics = await page.evaluate(() => {
    const frame = document.querySelector(".reader .illustration");
    const svg = frame?.querySelector("svg");
    if (!frame || !svg) return null;
    const frameBox = frame.getBoundingClientRect();
    const svgBox = svg.getBoundingClientRect();
    return {
      frameWidth: frameBox.width,
      svgWidth: svgBox.width,
      leftGap: svgBox.left - frameBox.left,
      rightGap: frameBox.right - svgBox.right,
    };
  });
  if (!metrics) {
    throw new Error("Topic hero illustration is missing");
  }
  if (metrics.leftGap > 2 || metrics.rightGap > 2 || metrics.svgWidth < metrics.frameWidth - 4) {
    throw new Error(`Topic hero illustration is letterboxed: ${JSON.stringify(metrics)}`);
  }
}

async function assertNoOverlap(page) {
  const overflow = await page.evaluate(() => {
    const nodes = [...document.querySelectorAll("button, a, h1, h2, p, input")];
    return nodes.some((node) => node.scrollWidth > node.clientWidth + 2 && getComputedStyle(node).overflow === "hidden");
  });
  if (overflow) {
    throw new Error("Found clipped overflow on an interactive or text node");
  }
}

async function main() {
  await run("pnpm", ["typecheck"]);
  await run("pnpm", ["lint"]);
  await run("pnpm", ["test"]);
  await run("pnpm", ["build"]);
  await run("pnpm", ["db:migrate"]);
  await run("pnpm", ["db:seed"]);

  const apiAlreadyUp = await fetch("http://127.0.0.1:8787/api/health")
    .then((res) => res.ok)
    .catch(() => false);
  const webAlreadyUp = await fetch("http://127.0.0.1:5173/")
    .then((res) => res.ok)
    .catch(() => false);
  const api = apiAlreadyUp ? null : start("pnpm", ["dev:api"]);
  const web = webAlreadyUp ? null : start("pnpm", ["dev:web"]);
  const consoleErrors = [];

  try {
    await waitFor("http://127.0.0.1:8787/api/health");
    await waitFor("http://127.0.0.1:5173/");

    const health = await fetch("http://127.0.0.1:8787/api/health").then((res) => res.json());
    if (!health.ok || health.topics !== 60) {
      throw new Error(`Unexpected health payload: ${JSON.stringify(health)}`);
    }

    const browser = await chromium.launch();
    const desktop = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    desktop.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    desktop.on("pageerror", (error) => consoleErrors.push(error.message));

    await desktop.goto("http://127.0.0.1:5173/", { waitUntil: "networkidle" });
    await desktop.getByText("Today's Wonder").waitFor();
    await desktop.getByRole("heading", { name: "Guess first", exact: true }).waitFor();
    await shot(desktop, "home_guess_first.png");
    const readBox = await desktop.getByRole("link", { name: "Read this wonder" }).boundingBox();
    const skipBox = await desktop.getByRole("link", { name: "Skip and read now" }).boundingBox();
    if (!readBox || !skipBox) {
      throw new Error("Guess-first actions are missing");
    }
    if (Math.abs(readBox.y - skipBox.y) > 8) {
      throw new Error("Guess-first actions are not on one horizontal row");
    }
    if (!(readBox.x + readBox.width <= skipBox.x + 1 || skipBox.x + skipBox.width <= readBox.x + 1)) {
      throw new Error("Guess-first actions overlap");
    }
    const primaryFill = await desktop.getByRole("link", { name: "Read this wonder" }).evaluate((node) => {
      const style = getComputedStyle(node);
      return { color: style.color, background: style.backgroundColor };
    });
    if (primaryFill.color === primaryFill.background) {
      throw new Error(`Guess-first primary button has no contrast: ${JSON.stringify(primaryFill)}`);
    }
    await desktop.screenshot({
      path: new URL("desktop_en_adult_feed.png", artifacts).pathname,
    });

    await desktop.getByRole("tab", { name: "Kids 6–9" }).click();
    await desktop.locator(".hero").waitFor();
    await desktop.screenshot({
      path: new URL("desktop_en_kids_feed.png", artifacts).pathname,
    });

    await desktop.getByRole("button", { name: "VI", exact: true }).click();
    await desktop.getByText("Kỳ diệu hôm nay").waitFor();
    await desktop.screenshot({
      path: new URL("desktop_vi_kids_feed.png", artifacts).pathname,
    });

    await desktop.getByRole("button", { name: "EN", exact: true }).click();
    await desktop.goto("http://127.0.0.1:5173/topics/why-the-sky-is-blue", {
      waitUntil: "networkidle",
    });
    await desktop.locator(".reader h1").waitFor();
    await desktop.getByRole("button", { name: "Rayleigh scattering" }).click();
    await desktop.locator("[data-widget='sky-scattering']").waitFor();
    await shot(desktop, "topic_depth_vocab_widget.png");
    await assertNoOverlap(desktop);
    await assertHeroFillsFrame(desktop);

    await desktop.goto("http://127.0.0.1:5173/topics/pho-broth-chemistry", {
      waitUntil: "networkidle",
    });
    await desktop.locator(".reader h1").waitFor();
    await shot(desktop, "topic_pho_hero.png");
    await assertHeroFillsFrame(desktop);

    await desktop.goto("http://127.0.0.1:5173/topics/how-airplanes-stay-up", {
      waitUntil: "networkidle",
    });
    await desktop.getByRole("tab", { name: "Everyday Adult" }).click();
    await desktop.getByRole("heading", { name: "Why airplanes stay in the air" }).waitFor();

    await desktop.getByRole("button", { name: "EN + VI" }).click();
    await desktop.locator("[data-reading-mode='parallel']").waitFor();
    await shot(desktop, "parallel_en_vi.png");

    await desktop.getByRole("button", { name: "EN", exact: true }).click();
    await desktop.getByRole("button", { name: "Co-read mode" }).click();
    await desktop.locator("[data-coread='on']").waitFor();
    await shot(desktop, "coread_mode.png");

    await desktop.goto("http://127.0.0.1:5173/topics/how-do-rockets-launch", {
      waitUntil: "networkidle",
    });
    await desktop.locator("[data-widget='rocket-thrust']").waitFor();
    await desktop.goto("http://127.0.0.1:5173/topics/mid-autumn-moon-tides", {
      waitUntil: "networkidle",
    });
    await desktop.locator("[data-widget='moon-tides']").waitFor();
    await desktop.goto("http://127.0.0.1:5173/topics/why-do-earthquakes-happen", {
      waitUntil: "networkidle",
    });
    await desktop.locator("[data-widget='plate-stress']").waitFor();

    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
    mobile.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    mobile.on("pageerror", (error) => consoleErrors.push(error.message));
    await mobile.goto("http://127.0.0.1:5173/", { waitUntil: "networkidle" });
    await mobile.getByRole("button", { name: "EN", exact: true }).click();
    await mobile.getByText("Today's Wonder").waitFor();
    await mobile.screenshot({
      path: new URL("mobile_en_feed.png", artifacts).pathname,
    });
    await mobile.getByRole("button", { name: "Reading comfort" }).click();
    await mobile.getByRole("button", { name: "A++" }).click();
    await mobile.getByRole("button", { name: "Calm high contrast" }).click();
    await mobile.getByRole("button", { name: "Reading comfort" }).click();
    const todayTop = await mobile.getByText("Today's Wonder").evaluate((node) => node.getBoundingClientRect().top);
    if (todayTop > 520) {
      throw new Error(`Today's Wonder starts too low on mobile: ${todayTop}`);
    }
    const pageOverflow = await mobile.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    if (pageOverflow) {
      throw new Error("Mobile home page has horizontal overflow");
    }
    await mobile.goto("http://127.0.0.1:5173/topics/why-the-sky-is-blue", {
      waitUntil: "networkidle",
    });
    await mobile.locator(".reader h1").waitFor();
    await shot(mobile, "mobile_a_plus_plus_high_contrast.png");
    await mobile.screenshot({
      path: `${cursorArtifacts}/mobile_a_plus_plus_high_contrast_full.png`,
      fullPage: true,
    });
    await assertNoOverlap(mobile);
    await mobile.screenshot({
      path: new URL("mobile_vi_feed.png", artifacts).pathname,
    });

    await browser.close();

    if (consoleErrors.length > 0) {
      throw new Error(`Browser console errors:\n${consoleErrors.join("\n")}`);
    }
    console.log("verify: all checks passed");
  } finally {
    stop(api);
    stop(web);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
