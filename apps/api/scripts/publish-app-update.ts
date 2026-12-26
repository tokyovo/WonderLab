// Sends new JavaScript and pictures to the phones that have the app.
//
//   pnpm app-update COMMIT --dry-run     makes and signs it, uploads nothing
//   pnpm app-update COMMIT --remote      and puts it live
//   pnpm app-update --back --remote      phones go back to the update before
//
// --local instead of --remote is for `wrangler dev`. --api URL is for a server
// other than the one in apps/mobile/src/config.ts. --runtime VERSION, with --back,
// is for an APK with other native parts than the one in this folder's app.json.
//
// Phones look for an update when the app starts and run it from the next start on.
// The files go up first and the answer that names them last, so a phone never
// hears of a file that is not there yet. Nothing is ever deleted.
//
// With --remote the source map goes to Sentry, so a crash report of this update
// names the line of our code. That needs Sentry's command line tool, logged in.
import { execFileSync, spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { URL, fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { brotliCompressSync, constants } from "node:zlib";
import { answerKey, fileKey, liveKey } from "../src/app-updates.ts";
import { ANSWER_TYPE, again, asset, backToApk, launchAsset, pack, sha256InHex, unpack, type Answer, type Asset, type Manifest } from "./app-update.ts";

const BUCKET = "wonderlab-app-updates";
const SENTRY_PROJECT = "tokyovo/wonderlab";
const PRIVATE_KEY = join(homedir(), ".wonderlab-keys/private-key.pem");
const api = fileURLToPath(new URL("..", import.meta.url));
const repo = join(api, "../..");

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    "dry-run": { type: "boolean" }, local: { type: "boolean" }, remote: { type: "boolean" },
    back: { type: "boolean" }, api: { type: "string" }, runtime: { type: "string" },
  },
});
const [where, ...others] = (["dry-run", "local", "remote"] as const).filter((name) => values[name]);
if (!where || others.length > 0) throw new Error("Say one of --dry-run, --local and --remote");
if (positionals.length !== (values.back ? 0 : 1)) throw new Error("Name one commit, or --back and no commit");

const privateKey = readFileSync(PRIVATE_KEY, "utf8");
const work = mkdtempSync(join(tmpdir(), "wonderlab-update-"));
const kilobytes = (bytes: number) => `${Math.round(bytes / 1024)} KB`;

const wrangler = (...args: string[]) => spawnSync("npx", ["wrangler", "r2", ...args, `--${where}`], { cwd: api, encoding: "utf8" });

function upload(...args: string[]) {
  const { status, stdout, stderr } = wrangler(...args);
  if (status !== 0) throw new Error(`Upload failed, and phones still get what they got before.\n${stdout}${stderr}`);
}

// Null when there is no such answer. Any other trouble stops the script: taking
// it for "nothing there" would lose the way back.
function read(key: string, certificate: string): Answer | null {
  const file = join(work, "answer");
  const { status, stdout, stderr } = wrangler("object", "get", `${BUCKET}/${key}`, "--file", file);
  if (status === 0) return unpack(readFileSync(file, "utf8"), certificate);
  if (`${stdout}${stderr}`.includes("The specified key does not exist")) return null;
  throw new Error(`Cannot read ${key}\n${stdout}${stderr}`);
}

function goLive(runtimeVersion: string, id: string, answer: Answer, certificate: string) {
  const file = join(work, "live");
  writeFileSync(file, pack(answer, privateKey, certificate));
  for (const key of [answerKey(runtimeVersion, id), liveKey(runtimeVersion)]) {
    upload("object", "put", `${BUCKET}/${key}`, "--file", file, "--content-type", ANSWER_TYPE);
  }
}

type Stored = { readonly asset: Asset; readonly file: string; readonly encoding?: "br" };

// Builds in a fresh folder of the commit, so nothing unfinished gets out.
function build(commit: string) {
  const tree = join(work, "tree");
  mkdirSync(tree);
  execFileSync("tar", ["x", "-C", tree], { input: execFileSync("git", ["archive", commit], { cwd: repo, maxBuffer: 2 ** 31 - 1 }), maxBuffer: 2 ** 31 - 1 });
  const mobile = join(tree, "apps/mobile");
  // Nothing from this shell may end up in the app.
  const env: NodeJS.ProcessEnv = { ...process.env, EXPO_NO_TELEMETRY: "1", CI: "1" };
  for (const name of Object.keys(env)) if (name.startsWith("EXPO_PUBLIC_")) delete env[name];
  // tsx sets this one, and with it Expo finds packages that the app does not have.
  delete env.NODE_PATH;
  if (values.api) env.EXPO_PUBLIC_API_BASE_URL = values.api;
  // Named in crash reports.
  env.EXPO_PUBLIC_COMMIT = commit;
  const run = (cwd: string, command: string, ...args: string[]) =>
    execFileSync(command, args, { cwd, env, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"], maxBuffer: 2 ** 28 });

  console.log("Installing packages");
  run(tree, "corepack", "pnpm", "install", "--frozen-lockfile", "--prefer-offline");
  // Stops when the native parts of this commit are not the ones app.json names.
  const runtimeVersion = run(mobile, "node", "scripts/native-version.mjs").trim();
  console.log("Bundling");
  env.NODE_ENV = "production";
  run(mobile, "npx", "expo", "export", "--platform", "android", "--source-maps", "--output-dir", "dist");
  const expoClient: unknown = JSON.parse(run(mobile, "npx", "expo", "config", "--type", "public", "--json"));

  type Exported = { bundle: string; assets: { path: string; ext: string }[] };
  const exported = (JSON.parse(readFileSync(join(mobile, "dist/metadata.json"), "utf8")) as { fileMetadata: { android: Exported } }).fileMetadata.android;
  const bundle = readFileSync(join(mobile, "dist", exported.bundle));
  // A third of the size, and the app unpacks it by itself.
  const packed = join(work, "bundle.br");
  writeFileSync(packed, brotliCompressSync(bundle, { params: { [constants.BROTLI_PARAM_LGWIN]: 24, [constants.BROTLI_PARAM_SIZE_HINT]: bundle.length } }));
  const launch: Stored = { asset: launchAsset(bundle), file: packed, encoding: "br" };
  const byKey = new Map<string, Stored>();
  for (const { path, ext } of exported.assets) {
    const file = join(mobile, "dist", path);
    const made = asset(path, ext, readFileSync(file));
    byKey.set(made.key, { asset: made, file });
  }
  return { runtimeVersion, expoClient, launch, bundles: dirname(join(mobile, "dist", exported.bundle)), assets: [...byKey.values()], certificate: readFileSync(join(mobile, "certs/certificate.pem"), "utf8") };
}

// Phones never get the source map. An update is worth more than readable crash
// reports, so trouble here does not stop it.
function sendSourceMap(folder: string) {
  const env = { ...process.env, PATH: `${process.env.PATH}:${join(homedir(), ".local/bin")}`, SENTRY_CLI_NO_TELEMETRY: "1" };
  const { status, stdout, stderr } = spawnSync("sentry", ["sourcemap", "upload", SENTRY_PROJECT, folder, "--ext", ".hbc", "--no-rewrite", "--wait"], { env, encoding: "utf8" });
  if (status === 0) return console.log("Source map sent to Sentry");
  console.warn(`WARNING: Sentry did not get the source map, so crash reports of this update will be hard to read.\n${stdout ?? ""}${stderr ?? "Its command line tool, sentry, is not installed."}`);
}

function publish(name: string) {
  const commit = execFileSync("git", ["rev-parse", "--verify", `${name}^{commit}`], { cwd: repo, encoding: "utf8" }).trim();
  const { runtimeVersion, expoClient, launch, bundles, assets, certificate } = build(commit);
  const live = where === "dry-run" ? null : read(liveKey(runtimeVersion), certificate);
  const old = live?.name === "manifest" ? live.value : null;
  const manifest: Manifest = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    runtimeVersion,
    launchAsset: launch.asset,
    assets: assets.map(({ asset }) => asset),
    metadata: { commit, before: old?.id ?? "" },
    extra: { expoClient },
  };
  const answer: Answer = { name: "manifest", value: manifest };
  const size = pack(answer, privateKey, certificate).length;
  console.log(`Update ${manifest.id} of commit ${commit.slice(0, 8)} for native parts ${runtimeVersion}`);
  console.log(`${kilobytes(readFileSync(launch.file).length)} of JavaScript, ${assets.length} pictures and sounds, ${kilobytes(size)} of list, signed`);
  if (where === "dry-run") return console.log("Dry run: nothing was uploaded.");

  if (where === "remote") sendSourceMap(bundles);

  // An answer goes live only after its files, so what it names is there already.
  const there = new Set(old ? [old.launchAsset, ...old.assets].map(sha256InHex) : []);
  const missing = [launch, ...assets].filter(({ asset }) => !there.has(sha256InHex(asset)));
  const groups = Map.groupBy(missing, ({ asset, encoding }) => `${asset.contentType} ${encoding ?? ""}`);
  for (const [group, files] of groups) {
    const [type = "", encoding] = group.split(" ");
    const list = join(work, "upload.json");
    writeFileSync(list, JSON.stringify(files.map(({ asset, file }) => ({ key: fileKey(sha256InHex(asset)), file }))));
    upload("bulk", "put", BUCKET, "--filename", list, "--content-type", type, ...(encoding ? ["--content-encoding", encoding] : []));
  }
  goLive(runtimeVersion, manifest.id, answer, certificate);
  console.log(`Live. ${missing.length} new files. Before it: ${old ? `${old.id}, commit ${old.metadata.commit.slice(0, 8)}` : "what is in the APK"}.`);
}

function goBack() {
  const mobile = join(repo, "apps/mobile");
  const certificate = readFileSync(join(mobile, "certs/certificate.pem"), "utf8");
  const runtimeVersion = values.runtime ?? (JSON.parse(readFileSync(join(mobile, "app.json"), "utf8")) as { expo: { runtimeVersion: string } }).expo.runtimeVersion;
  if (where === "dry-run") throw new Error("--back has no dry run: it has to read what is live");
  const live = read(liveKey(runtimeVersion), certificate);
  if (live?.name !== "manifest") return console.log(`Phones with native parts ${runtimeVersion} already run what is in their APK.`);
  const { before } = live.value.metadata;
  const now = new Date();
  if (!before) {
    goLive(runtimeVersion, randomUUID(), { name: "directive", value: backToApk(now) }, certificate);
    return console.log("Live. Phones go back to what is in their APK.");
  }
  const old = read(answerKey(runtimeVersion, before), certificate);
  if (old?.name !== "manifest") throw new Error(`The update before, ${before}, is missing`);
  const manifest = again(old.value, now);
  goLive(runtimeVersion, manifest.id, { name: "manifest", value: manifest }, certificate);
  console.log(`Live. Phones go back to commit ${manifest.metadata.commit.slice(0, 8)}, as update ${manifest.id}.`);
}

try {
  if (values.back) goBack();
  else publish(positionals[0]!);
} finally {
  rmSync(work, { recursive: true, force: true });
}
