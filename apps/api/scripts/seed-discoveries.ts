// Reads content/discoveries and writes what the two seed commands need:
// .wrangler/discoveries.sql for D1, .wrangler/discovery-pictures.json for R2.
// The files go up first, so no row ever names one that is not there yet. One of
// them is the finished list.
// Photos also get a small cover for their card, which needs ffmpeg.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { URL, fileURLToPath } from "node:url";
import { makeCovers } from "./covers.ts";
import { discoveryList, discoverySql, inTurns, readDiscovery, uploads } from "./discovery-rows.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
// Another folder can be named to try items that are not in this branch.
const from = resolve(process.argv[2] ?? join(root, "../../content/discoveries"));
const out = join(root, ".wrangler");

const slugs = readdirSync(from).filter((file) => file.endsWith(".json")).map((file) => file.slice(0, -5)).sort();
const items = inTurns(slugs.map((slug) => readDiscovery(slug, readFileSync(join(from, `${slug}.json`)), readFileSync(join(from, `${slug}.jpg`)))));

const coversDir = join(out, "discovery-covers");
mkdirSync(coversDir, { recursive: true });
const { pictures, covers } = uploads(items, (slug) => join(from, `${slug}.jpg`), (slug) => join(coversDir, `${slug}.jpg`));
// Before the two files, so without ffmpeg nothing is seeded.
const sizes = await makeCovers(covers.map(({ file }) => ({ photo: join(from, basename(file)), cover: file })));

writeFileSync(join(out, "discoveries.sql"), discoverySql(items));
const list = { ...discoveryList(items), file: join(out, "discovery-list.json") };
writeFileSync(list.file, list.json);
writeFileSync(join(out, "discovery-pictures.json"), JSON.stringify([...pictures, ...covers, { key: list.key, file: list.file }]));
const kilobytes = (bytes: number) => `${(bytes / 1024).toFixed(1)} KB`;
const total = sizes.reduce((sum, size) => sum + size, 0);
console.log(`Wrote ${items.length} Discoveries from ${from}`);
console.log(`Made ${sizes.length} covers, ${kilobytes(total / Math.max(1, sizes.length))} on average and ${kilobytes(Math.max(0, ...sizes))} at most`);
