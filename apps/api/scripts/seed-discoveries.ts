// Reads content/discoveries and writes what the two seed commands need:
// .wrangler/discoveries.sql for D1, .wrangler/discovery-pictures.json for R2.
// Pictures go up first, so no row ever names a picture that is not there yet.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { URL, fileURLToPath } from "node:url";
import { pictureKey } from "../src/discoveries.ts";
import { discoverySql, inTurns, readDiscovery } from "./discovery-rows.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
// Another folder can be named to try items that are not in this branch.
const from = resolve(process.argv[2] ?? join(root, "../../content/discoveries"));
const out = join(root, ".wrangler");

const slugs = readdirSync(from).filter((file) => file.endsWith(".json")).map((file) => file.slice(0, -5)).sort();
const items = inTurns(slugs.map((slug) => readDiscovery(slug, readFileSync(join(from, `${slug}.json`)), readFileSync(join(from, `${slug}.jpg`)))));

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "discoveries.sql"), discoverySql(items));
writeFileSync(
  join(out, "discovery-pictures.json"),
  JSON.stringify(items.map(({ item, version }) => ({ key: pictureKey(item.slug, version), file: join(from, `${item.slug}.jpg`) }))),
);
console.log(`Wrote ${items.length} Discoveries from ${from}`);
