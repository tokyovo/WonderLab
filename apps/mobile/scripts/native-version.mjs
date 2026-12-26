// The runtimeVersion in app.json: a hash of the app's native parts. A phone takes
// an update only when both have the same one, so JavaScript never meets native
// parts that it was not written for.
//
//   node scripts/native-version.mjs           stops when app.json is behind
//   node scripts/native-version.mjs --write   brings app.json up to date
//
// A new value means that the phones out there need a new APK first.
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const { createFingerprintAsync } = createRequire(import.meta.url)("expo/fingerprint");
const app = fileURLToPath(new URL("../", import.meta.url));
const file = `${app}app.json`;

const { hash } = await createFingerprintAsync(app, { platforms: ["android"], silent: true });
const now = hash.slice(0, 16);
const text = readFileSync(file, "utf8");
const written = JSON.parse(text).expo.runtimeVersion;

if (written === now) {
  console.log(now);
} else if (process.argv.includes("--write")) {
  writeFileSync(file, text.replace(`"runtimeVersion": "${written}"`, `"runtimeVersion": "${now}"`));
  console.log(`${written} -> ${now}`);
} else {
  console.error(`The native parts changed: runtimeVersion is ${written} and should be ${now}.`);
  console.error("Run `pnpm --filter @wonderlab/mobile native-version --write`. Phones need a new APK before they can take updates of this version.");
  process.exit(1);
}
