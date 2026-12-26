// Checks Discoveries in content/discoveries:
//   npx tsx scripts/check-discovery.mts [--sources] [<slug> ...]
// With no slug it checks all of them, and that every related slug exists.
// A "look" line is no failure. It says where the title, the hook or a photo's
// text may give the guess away; it misses hooks that say it in other words.
// --sources also opens every source and lists runs of eight English words that
// match it, so copied text shows up. It needs the network. Set PAGE_TOOL to a
// command that prints a page's text to fetch through a shared cache instead.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { DEPTH_LEVELS, WONDERS, discoveryIssues, guessHints, parseDiscovery, type Discovery } from "../packages/shared/src/index.ts";

const dir = new URL("../content/discoveries/", import.meta.url);
const MAX_PICTURE_BYTES = 120_000;
const RUN = 8;
const online = process.argv.includes("--sources");
const named = process.argv.slice(2).filter((arg) => !arg.startsWith("--"));
const files = readdirSync(dir).filter((file) => file.endsWith(".json")).map((file) => file.slice(0, -5));
const known = new Set<string>([...files, ...WONDERS.map((wonder) => wonder.slug)]);
const wonders = new Set<string>(WONDERS.map((wonder) => wonder.slug));

const plain = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim().split(" ");
const ENTITIES: Record<string, string> = { amp: "&", nbsp: " ", quot: '"', apos: "'", rsquo: "'", lsquo: "'", ndash: " ", mdash: " " };
const pageText = (html: string) =>
  html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/?(p|div|li|h\d|br|td|tr|section)\b[^>]*>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&(\w+);/g, (all, name: string) => ENTITIES[name] ?? all);

async function readPage(url: string): Promise<string> {
  const tool = process.env.PAGE_TOOL;
  if (tool) {
    const run = spawnSync(tool, [url], { encoding: "utf8", maxBuffer: 50_000_000 });
    if (run.status !== 0) throw new Error(run.stderr.trim());
    return run.stdout;
  }
  const response = await fetch(url, { headers: { "user-agent": "content-research/0.1" }, signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  if (!/html|text/.test(response.headers.get("content-type") ?? "")) throw new Error("not a web page");
  return pageText(await response.text());
}

async function copied(item: Discovery): Promise<string[]> {
  const english = [...DEPTH_LEVELS.map((level) => item.body.en[level]), item.didYouKnow.en, item.guess.why.en, ...item.quiz.map((question) => question.why.en)].map(plain);
  const notes: string[] = [];
  for (const { url } of item.sources) {
    try {
      const page = ` ${plain(await readPage(url)).join(" ")} `;
      for (const words of english)
        for (let i = 0; i + RUN <= words.length; i++) {
          const run = words.slice(i, i + RUN).join(" ");
          if (page.includes(` ${run} `)) notes.push(`same words as ${url}: "${run}"`);
        }
    } catch (error) {
      notes.push(`could not open, compare by hand: ${url}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  return notes;
}

for (const slug of named.length ? named : files) {
  const issues: string[] = [];
  let notes: string[] = [];
  try {
    const parsed = parseDiscovery(JSON.parse(readFileSync(new URL(`${slug}.json`, dir), "utf8")));
    if (!parsed.ok) issues.push(...parsed.errors.map((error) => `${error.path}: ${error.message}`));
    else {
      const item = parsed.value;
      if (item.slug !== slug) issues.push(`slug is ${item.slug}`);
      if (wonders.has(slug)) issues.push("a wonder already has this slug");
      issues.push(...discoveryIssues(item));
      if (!named.length) for (const other of item.related) if (!known.has(other)) issues.push(`related ${other} does not exist`);
      notes = guessHints(item).map(({ locale, place, words }) => `the ${place} has a word of the guess's right answer (${locale}): ${words.join(", ")}`);
      if (online) notes.push(...(await copied(item)));
    }
    const picture = new URL(`${slug}.jpg`, dir);
    if (!existsSync(picture)) issues.push("no picture file");
    else {
      const bytes = readFileSync(picture);
      if (bytes[0] !== 0xff || bytes[1] !== 0xd8) issues.push("picture is not a JPEG");
      if (bytes.length > MAX_PICTURE_BYTES) issues.push(`picture is ${bytes.length} bytes, limit ${MAX_PICTURE_BYTES}`);
    }
  } catch (error) {
    issues.push(error instanceof Error ? error.message : String(error));
  }
  console.log([`${issues.length ? "✗" : "✓"} ${slug}`, ...issues.map((issue) => `    ${issue}`), ...notes.map((note) => `    look: ${note}`)].join("\n"));
  if (issues.length) process.exitCode = 1;
}
