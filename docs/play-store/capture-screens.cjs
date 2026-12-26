// Takes the raw phone screens for the Google Play pictures, in English and Vietnamese.
//
//   node docs/play-store/capture-screens.cjs PREVIEW_URL OUT_DIR
//
// PREVIEW_URL serves a browser build of apps/mobile. The repo has no such build
// of its own: the store, the sound and the reminder need stand-ins. The labs are
// played by tapping, as in apps/mobile/.maestro. Only the badges, the paths and
// Home start from a saved player, who has won nine of the 20 free wonders.
// Nothing here opens Browse, which would show the Discoveries.
//
// Every picture is 1080 wide: a 360 x 668 screen, which is a 360 x 800 phone
// without its status and navigation bars. make-screenshots.py frames them.
const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");

const [BASE, OUT] = process.argv.slice(2);
if (!BASE || !OUT) {
  console.error("Usage: capture-screens.cjs PREVIEW_URL OUT_DIR");
  process.exit(1);
}

const WON = [
  ["how-do-rockets-launch", 3],
  ["why-popcorn-pops", 3],
  ["why-ice-floats", 2],
  ["how-volcanoes-erupt", 3],
  ["vietnamese-water-puppetry", 1],
  ["why-the-sky-is-blue", 2],
  ["mid-autumn-moon-tides", 3],
  ["how-airplanes-stay-up", 3],
  ["why-dinosaurs-disappeared", 2],
].map(([slug, stars]) => ({ slug, guess: 0, missions: [0, 1, 2].map((i) => i < stars) }));

// The day decides Today's Wonder, so both languages are taken on the same one.
const DAY = "2026-12-25";
const today = Date.parse(DAY) / 864e5;

const family = (locale, { finished = [], level = "kids" }) => ({
  profiles: [
    {
      id: "p1",
      animal: "buffalo",
      name: "",
      state: {
        prefs: { readingMode: locale, locale, level, fontScale: "a", highContrast: false, narrationRate: 1 },
        savedSlugs: [],
        savedWords: [],
        passport: { explored: [], climbed: [] },
        progress: { finished, reviews: [], days: { count: finished.length ? 5 : 1, last: today }, unfinished: [] },
      },
    },
  ],
  activeId: "p1",
  welcomed: true,
  sound: true,
  reminder: false,
});

const find = (page, id) => page.getByTestId(id).filter({ visible: true }).first();
const tap = async (page, id, times = 1) => {
  for (let i = 0; i < times; i++) await find(page, id).click();
};
const toLab = async (page) => {
  await tap(page, "guess-0");
  await tap(page, "play-next");
  await find(page, "lab-scene").waitFor();
};

const SCREENS = {
  rocket: {
    url: "/play/how-do-rockets-launch",
    act: async (page) => {
      await toLab(page);
      await tap(page, "lab-tanks-plus");
      await tap(page, "lab-launch");
      await find(page, "mission-1-done").waitFor();
      await tap(page, "lab-engines-plus");
      await tap(page, "lab-launch");
      await find(page, "mission-2-done").waitFor();
    },
  },
  popcorn: {
    url: "/play/why-popcorn-pops",
    act: async (page) => {
      await toLab(page);
      await tap(page, "lab-value-plus", 34);
      await find(page, "mission-2-done").waitFor();
    },
  },
  home: { url: "/", won: WON },
  story: {
    url: "/play/why-we-get-goosebumps",
    act: async (page) => {
      await toLab(page);
      const { x, y, width, height } = await find(page, "lab-scene").boundingBox();
      for (let i = 0; i < 3; i++) {
        await page.mouse.move(x + width / 2, y + height * 0.6);
        await page.mouse.down();
        await page.mouse.move(x + width / 2, y + height * 0.3, { steps: 8 });
        await page.mouse.up();
      }
      await tap(page, "play-next");
      await find(page, "story-0").waitFor();
      await page.waitForTimeout(600);
      await tap(page, "play-next");
      await find(page, "story-1").waitFor();
    },
  },
  article: {
    url: "/topic/how-volcanoes-erupt",
    level: "explorer",
    act: async (page) => {
      await tap(page, "level-toggle");
      await page.mouse.move(180, 400);
      await page.mouse.wheel(0, 150);
    },
  },
  badges: { url: "/saved", won: WON },
  path: { url: "/path/vietnam", won: WON },
  penguins: {
    url: "/play/why-ice-floats",
    act: async (page) => {
      await toLab(page);
      await tap(page, "lab-add", 4);
      await find(page, "mission-1-done").waitFor();
    },
  },
};

async function capture(browser, locale, name) {
  const { url, act, won, level } = SCREENS[name];
  const context = await browser.newContext({
    viewport: { width: 360, height: 668 },
    deviceScaleFactor: 3,
    locale: locale === "vi" ? "vi-VN" : "en-US",
    timezoneId: "UTC",
  });
  if (won) await context.clock.install({ time: new Date(`${DAY}T10:00:00Z`) });
  // The app has all it needs. Nothing may come from the network.
  await context.route((to) => to.host !== new URL(BASE).host, (route) => route.abort());
  await context.addInitScript(
    (saved) => localStorage.getItem("wonderlab.family.v1") ?? localStorage.setItem("wonderlab.family.v1", saved),
    JSON.stringify(family(locale, { finished: won, level })),
  );
  const page = await context.newPage();
  page.setDefaultTimeout(30000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(new URL(url, BASE).href);
  await page.locator("[data-testid]").first().waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(800);
  if (act) await act(page);
  await page.mouse.move(0, 0);
  await page.waitForTimeout(4000); // a won star has landed and the confetti is over
  await page.screenshot({ path: path.join(OUT, locale, `${name}.png`) });
  await context.close();
  if (errors.length) throw new Error(`${locale}/${name}: ${errors[0]}`);
  console.log(`${locale}/${name}`);
}

(async () => {
  const browser = await chromium.launch();
  try {
    for (const locale of ["en", "vi"]) fs.mkdirSync(path.join(OUT, locale), { recursive: true });
    // Both languages side by side, one screen each at a time.
    await Promise.all(
      ["en", "vi"].map(async (locale) => {
        for (const name of Object.keys(SCREENS)) await capture(browser, locale, name);
      }),
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
