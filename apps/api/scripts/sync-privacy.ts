// Writes the Worker's privacy page to apps/web/public/privacy.html so static
// asset hosting serves the same bytes at /privacy. handler.test.ts fails if
// the copies drift.
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PRIVACY_HTML } from "../src/privacy-page.ts";

const target = join(
  dirname(fileURLToPath(import.meta.url)),
  "../../web/public/privacy.html",
);
writeFileSync(target, PRIVACY_HTML);
console.log(`Wrote ${target}`);
