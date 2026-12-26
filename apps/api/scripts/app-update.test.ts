// An update from the publishing step through the route to a phone, with a key
// and certificate made for this test only.
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { URL } from "node:url";
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { answerAppUpdates, fileKey, liveKey, type UpdateFiles } from "../src/app-updates.ts";
import { PRIVACY_HTML } from "../src/privacy-page.ts";
import { ANSWER_TYPE, KEY_ID, again, asset, backToApk, launchAsset, pack, sha256, type Answer, type Manifest } from "./app-update.ts";
import { takeUpdate } from "./ask-app-update.ts";

const NATIVE = "0123456789abcdef";
const API = "http://wonderlab.test/api";
const JS = Buffer.from("the app's JavaScript");
const PICTURE = Buffer.from("a picture");

type Pair = { key: string; certificate: string };
let ours: Pair;
let theirs: Pair;

function makePair(): Pair {
  const folder = mkdtempSync(join(tmpdir(), "wonderlab-test-key-"));
  const [key, certificate] = [join(folder, "key.pem"), join(folder, "certificate.pem")];
  try {
    execFileSync("openssl", ["req", "-x509", "-newkey", "rsa:2048", "-nodes", "-subj", "/CN=test", "-days", "2", "-keyout", key, "-out", certificate], { stdio: "ignore" });
    return { key: readFileSync(key, "utf8"), certificate: readFileSync(certificate, "utf8") };
  } finally {
    rmSync(folder, { recursive: true });
  }
}

beforeAll(() => {
  ours = makePair();
  theirs = makePair();
});

// What R2 does: a tag for each file, and no body when the phone has that tag.
let stored: Map<string, { bytes: Uint8Array<ArrayBuffer>; type: string }>;
const bucket: UpdateFiles = {
  async get(key, asked) {
    const found = stored.get(key);
    if (!found) return null;
    const tag = `"${sha256(found.bytes, "hex")}"`;
    return { body: asked.get("If-None-Match") === tag ? null : found.bytes, headers: new Headers({ ETag: tag, "Content-Type": found.type }) };
  },
};

const put = (key: string, bytes: string | Buffer, type: string) => stored.set(key, { bytes: new Uint8Array(Buffer.from(bytes)), type });
const goLive = (answer: Answer) => put(liveKey(NATIVE), pack(answer, ours.key, ours.certificate), ANSWER_TYPE);

const server = (async (input: string, init?: RequestInit) => (await answerAppUpdates(new Request(input, init), bucket)) ?? new Response(null, { status: 404 })) as typeof fetch;
const phone = (more: { runtimeVersion?: string; tag?: string | null } = {}) =>
  takeUpdate({ api: API, runtimeVersion: NATIVE, certificatePem: ours.certificate, ...more }, server);

const manifest = (): Manifest => ({
  id: randomUUID(),
  createdAt: "2026-12-26T10:00:00.000Z",
  runtimeVersion: NATIVE,
  launchAsset: launchAsset(JS),
  assets: [asset("assets/0a328cd9c1afd0afe8e3b1ec5165b1b4", "png", PICTURE)],
  metadata: { commit: "c0ffee", before: "" },
  extra: { expoClient: { name: "WonderLab" } },
});

beforeEach(() => {
  stored = new Map();
  put(fileKey(sha256(JS, "hex")), JS, "application/javascript");
  put(fileKey(sha256(PICTURE, "hex")), PICTURE, "image/png");
});

describe("a phone that asks for an update", () => {
  it("gets the live one, with every file as it was signed", async () => {
    const value = manifest();
    goLive({ name: "manifest", value });
    expect(await phone()).toMatchObject({ kind: "update", manifest: value, downloaded: JS.length + PICTURE.length });
  });

  it("gets nothing twice", async () => {
    goLive({ name: "manifest", value: manifest() });
    const first = await phone();
    expect(await phone({ tag: first.kind === "update" ? first.tag : null })).toEqual({ kind: "same" });
  });

  it("gets nothing when its native parts are others, or before the first update", async () => {
    expect(await phone()).toEqual({ kind: "nothing" });
    goLive({ name: "manifest", value: manifest() });
    expect(await phone({ runtimeVersion: "fedcba9876543210" })).toEqual({ kind: "nothing" });
  });

  it("goes back when it is told to, and the older update counts as newer", async () => {
    goLive({ name: "directive", value: backToApk(new Date()) });
    expect(await phone()).toMatchObject({ kind: "back to the APK" });
    const old = manifest();
    const resent = again(old, new Date("2026-12-27T10:00:00Z"));
    expect(resent).toEqual({ ...old, id: resent.id, createdAt: "2026-12-27T10:00:00.000Z" });
    expect(resent.id).not.toBe(old.id);
  });

  it("refuses a list that was changed, or signed by someone else", async () => {
    const answer: Answer = { name: "manifest", value: manifest() };
    put(liveKey(NATIVE), pack(answer, ours.key, ours.certificate).replace("c0ffee", "c0ffef"), ANSWER_TYPE);
    await expect(phone()).rejects.toThrow("Incorrect signature");
    put(liveKey(NATIVE), pack(answer, theirs.key, theirs.certificate), ANSWER_TYPE);
    await expect(phone()).rejects.toThrow("Incorrect signature");
    put(liveKey(NATIVE), pack(answer, ours.key, ours.certificate).replace(/Expo-Signature.*\r\n/, ""), ANSWER_TYPE);
    await expect(phone()).rejects.toThrow("Not an answer for a phone");
  });

  it("refuses a file that is not the one in the signed list", async () => {
    goLive({ name: "manifest", value: manifest() });
    put(fileKey(sha256(JS, "hex")), "something else", "application/javascript");
    await expect(phone()).rejects.toThrow("is not the file that was signed");
  });
});

it("does not sign with a key that the app does not know", () => {
  expect(() => pack({ name: "manifest", value: manifest() }, theirs.key, ours.certificate)).toThrow("does not belong to the certificate");
});

describe("the route", () => {
  const ask = async (path: string, headers: Record<string, string> = {}) =>
    (await server(`${API}/app-updates/${path}`, { headers: { "Expo-Platform": "android", "Expo-Protocol-Version": "1", "Expo-Runtime-Version": NATIVE, ...headers } }));

  it("refuses what is not a question of our app", async () => {
    expect((await ask("manifest", { "Expo-Platform": "ios" })).status).toBe(400);
    expect((await ask("manifest", { "Expo-Protocol-Version": "0" })).status).toBe(406);
    expect((await ask("manifest", { "Expo-Runtime-Version": "../files" })).status).toBe(400);
  });

  it("gives out files by their hash only, and lets them be kept", async () => {
    expect((await ask(`files/${"a".repeat(64)}`)).status).toBe(404);
    expect((await ask("files/live")).status).toBe(404);
    expect((await ask(`files/${sha256(JS, "hex")}`)).headers.get("Cache-Control")).toBe("public, max-age=31536000, immutable");
  });
});

describe("the app's own settings", () => {
  const { expo } = JSON.parse(readFileSync(new URL("../../mobile/app.json", import.meta.url), "utf8")) as {
    expo: { updates: { codeSigningMetadata: { keyid: string }; fallbackToCacheTimeout: number; requestHeaders: Record<string, string> } };
  };

  it("ask for our key and never wait for the network", () => {
    expect(expo.updates.codeSigningMetadata.keyid).toBe(KEY_ID);
    expect(expo.updates.fallbackToCacheTimeout).toBe(0);
  });

  // expo-updates sends a random number for each phone, the text of the last crash
  // and the updates that failed on it. An empty value of our own takes their place.
  it("send no number for the phone, for as long as the privacy page says so", () => {
    expect(expo.updates.requestHeaders).toEqual({ "EAS-Client-ID": "", "Expo-Fatal-Error": "", "Expo-Recent-Failed-Update-IDs": "" });
    expect(PRIVACY_HTML).toContain("nothing that tells one phone from another");
    expect(PRIVACY_HTML).toContain("không có gì để phân biệt điện thoại này với điện thoại khác");
  });
});
