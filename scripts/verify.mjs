import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { setTimeout as delay } from "node:timers/promises";
import { chromium } from "playwright";

const artifacts = new URL("../artifacts/verify/", import.meta.url);
mkdirSync(artifacts, { recursive: true });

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

function start(command, args, cwd) {
  return spawn(command, args, { cwd, stdio: "inherit", shell: false });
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
    if (!health.ok || health.topics !== 12) {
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
    await desktop.screenshot({
      path: new URL("desktop_en_adult_feed.png", artifacts).pathname,
    });
    await desktop.screenshot({
      path: new URL("desktop_en_adult_feed_full.png", artifacts).pathname,
      fullPage: true,
    });

    await desktop.getByRole("tab", { name: "Kids 6–9" }).click();
    await desktop.locator("a.hero").waitFor();
    await desktop.screenshot({
      path: new URL("desktop_en_kids_feed.png", artifacts).pathname,
    });

    await desktop.getByRole("button", { name: "VI", exact: true }).click();
    await desktop.getByText("Kỳ diệu hôm nay").waitFor();
    await desktop.screenshot({
      path: new URL("desktop_vi_kids_feed.png", artifacts).pathname,
    });
    await desktop.screenshot({
      path: new URL("desktop_vi_kids_feed_full.png", artifacts).pathname,
      fullPage: true,
    });

    await desktop.getByRole("tab", { name: "Đào sâu" }).click();
    await desktop.locator("a.hero").waitFor();
    await desktop.locator("a.hero").click();
    await desktop.locator(".reader h1").waitFor();
    await desktop.screenshot({
      path: new URL("desktop_vi_deep_dive_reader.png", artifacts).pathname,
    });
    await desktop.screenshot({
      path: new URL("desktop_vi_deep_dive_reader_full.png", artifacts).pathname,
      fullPage: true,
    });

    await desktop.getByRole("button", { name: "EN", exact: true }).click();
    await desktop.getByRole("tab", { name: "Everyday Adult" }).click();
    await desktop.locator(".reader h1").waitFor();
    await desktop.screenshot({
      path: new URL("desktop_en_adult_reader.png", artifacts).pathname,
    });
    await desktop.screenshot({
      path: new URL("desktop_en_adult_reader_full.png", artifacts).pathname,
      fullPage: true,
    });

    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
    mobile.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    await mobile.goto("http://127.0.0.1:5173/", { waitUntil: "networkidle" });
    await mobile.getByRole("button", { name: "EN", exact: true }).click();
    await mobile.getByText("Today's Wonder").waitFor();
    await mobile.screenshot({
      path: new URL("mobile_en_feed.png", artifacts).pathname,
    });
    await mobile.getByRole("button", { name: "VI", exact: true }).click();
    await mobile.getByText("Kỳ diệu hôm nay").waitFor();
    await mobile.screenshot({
      path: new URL("mobile_vi_feed.png", artifacts).pathname,
    });
    await mobile.screenshot({
      path: new URL("mobile_vi_feed_full.png", artifacts).pathname,
      fullPage: true,
    });

    await browser.close();

    if (consoleErrors.length > 0) {
      throw new Error(`Browser console errors:\n${consoleErrors.join("\n")}`);
    }
    console.log("verify: all checks passed");
  } finally {
    api?.kill("SIGTERM");
    web?.kill("SIGTERM");
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
