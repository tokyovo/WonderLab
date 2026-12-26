// Asks for an update as the app does and checks everything the app checks.
//
//   pnpm app-update:ask http://127.0.0.1:8787/api
//
// It downloads all files, more than a phone would, and keeps none.
import { readFileSync } from "node:fs";
import { URL, fileURLToPath } from "node:url";
import { sha256, unpack, type Manifest } from "./app-update.ts";

export type Taken =
  | { readonly kind: "nothing" }
  | { readonly kind: "same" }
  | { readonly kind: "back to the APK"; readonly tag: string | null }
  | { readonly kind: "update"; readonly tag: string | null; readonly manifest: Manifest; readonly downloaded: number };

export type Phone = { readonly api: string; readonly runtimeVersion: string; readonly certificatePem: string; readonly tag?: string | null };

export async function takeUpdate({ api, runtimeVersion, certificatePem, tag }: Phone, ask: typeof fetch = fetch): Promise<Taken> {
  const address = `${api}/app-updates/manifest`;
  const response = await ask(address, {
    headers: {
      Accept: "multipart/mixed,application/expo+json,application/json",
      "Expo-Platform": "android",
      "Expo-Protocol-Version": "1",
      "Expo-Runtime-Version": runtimeVersion,
      "Expo-Expect-Signature": 'sig, keyid="main", alg="rsa-v1_5-sha256"',
      ...(tag ? { "If-None-Match": tag } : {}),
    },
  });
  if (response.status === 304) return { kind: "same" };
  if (response.status !== 204 && response.status !== 200) throw new Error(`HTTP ${response.status}: ${await response.text()}`);
  if (response.headers.get("expo-protocol-version") !== "1") throw new Error("No protocol version in the answer");
  if (response.status === 204) return { kind: "nothing" };
  const answer = unpack(await response.text(), certificatePem);
  const newTag = response.headers.get("etag");
  if (answer.name === "directive") return { kind: "back to the APK", tag: newTag };
  if (answer.value.runtimeVersion !== runtimeVersion) throw new Error("An update for other native parts");
  let downloaded = 0;
  for (const { url, hash, contentType } of [answer.value.launchAsset, ...answer.value.assets]) {
    const file = await ask(new URL(url, address).href);
    const bytes = new Uint8Array(await file.arrayBuffer());
    if (!file.ok || sha256(bytes, "base64url") !== hash) throw new Error(`${url} is not the file that was signed`);
    if (file.headers.get("content-type") !== contentType) throw new Error(`${url} is ${file.headers.get("content-type")}, not ${contentType}`);
    downloaded += bytes.length;
  }
  return { kind: "update", tag: newTag, manifest: answer.value, downloaded };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const mobile = fileURLToPath(new URL("../../mobile/", import.meta.url));
  const [api, runtimeVersion = JSON.parse(readFileSync(`${mobile}app.json`, "utf8")).expo.runtimeVersion as string] = process.argv.slice(2);
  if (!api) throw new Error("Which API? For example http://127.0.0.1:8787/api");
  const taken = await takeUpdate({ api, runtimeVersion, certificatePem: readFileSync(`${mobile}certs/certificate.pem`, "utf8") });
  console.log(`Native parts ${runtimeVersion}: ${taken.kind}`);
  if (taken.kind === "update") {
    const { id, createdAt, metadata, assets } = taken.manifest;
    console.log(`${id} of ${createdAt}, commit ${metadata.commit}\n${assets.length + 1} files, ${taken.downloaded} bytes, all as signed`);
  }
}
