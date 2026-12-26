// The answer that src/app-updates.ts sends to a phone: a list of files, or an
// order to go back to what came with the APK, signed with our key.
import { X509Certificate, createHash, createPrivateKey, randomUUID, sign, verify } from "node:crypto";
import { filePath } from "../src/app-updates.ts";

export const KEY_ID = "main";
const ALGORITHM = "rsa-v1_5-sha256";
// The parts are JSON on one line, so this can never appear in one.
const BOUNDARY = "wonderlab-update";
export const ANSWER_TYPE = `multipart/mixed; boundary=${BOUNDARY}`;

const TYPES: Readonly<Record<string, string>> = {
  json: "application/json",
  png: "image/png",
  jpg: "image/jpeg",
  webp: "image/webp",
  wav: "audio/wav",
  ttf: "font/ttf",
  xml: "application/xml",
};

export type Asset = {
  // The name the phone keeps the file under. For a picture or sound it is the one
  // the APK uses too, so a phone never downloads what came with its APK.
  readonly key: string;
  readonly contentType: string;
  readonly fileExtension?: string;
  // SHA-256 of the file, as base64url.
  readonly hash: string;
  readonly url: string;
};

export type Manifest = {
  readonly id: string;
  readonly createdAt: string;
  readonly runtimeVersion: string;
  readonly launchAsset: Asset;
  readonly assets: readonly Asset[];
  // before: the update that was live until this one. Empty for what is in the APK.
  readonly metadata: { readonly commit: string; readonly before: string };
  // Where the app finds its own name, version and link scheme.
  readonly extra: { readonly expoClient: unknown };
};

export type Directive = { readonly type: "rollBackToEmbedded"; readonly parameters: { readonly commitTime: string } };

export type Answer = { readonly name: "manifest"; readonly value: Manifest } | { readonly name: "directive"; readonly value: Directive };

export const sha256 = (bytes: Uint8Array, as: "hex" | "base64url"): string => createHash("sha256").update(bytes).digest(as);
export const sha256InHex = (asset: Asset): string => Buffer.from(asset.hash, "base64url").toString("hex");

// path is the name that `expo export` gave the file, with the APK's key in it.
export function asset(path: string, extension: string, bytes: Uint8Array): Asset {
  return {
    key: path.split("/").at(-1) ?? path,
    contentType: TYPES[extension] ?? "application/octet-stream",
    fileExtension: `.${extension}`,
    hash: sha256(bytes, "base64url"),
    url: filePath(sha256(bytes, "hex")),
  };
}

export function launchAsset(bytes: Uint8Array): Asset {
  const name = sha256(bytes, "hex");
  return { key: name, contentType: "application/javascript", hash: sha256(bytes, "base64url"), url: filePath(name) };
}

// A phone runs the newest update it has, so going back means sending the older
// one again under a new name and date.
export const again = (old: Manifest, now: Date): Manifest => ({ ...old, id: randomUUID(), createdAt: now.toISOString() });

export const backToApk = (now: Date): Directive => ({ type: "rollBackToEmbedded", parameters: { commitTime: now.toISOString() } });

// Checks the signature with the certificate that the app has, so a wrong key
// stops here and not on every phone.
export function pack(answer: Answer, privateKeyPem: string, certificatePem: string): string {
  const text = JSON.stringify(answer.value);
  const signature = sign("RSA-SHA256", Buffer.from(text), createPrivateKey(privateKeyPem));
  if (!verify("RSA-SHA256", Buffer.from(text), new X509Certificate(certificatePem).publicKey, signature)) {
    throw new Error("The key does not belong to the certificate in the app");
  }
  return [
    `--${BOUNDARY}`,
    `Content-Disposition: form-data; name="${answer.name}"`,
    "Content-Type: application/json; charset=utf-8",
    `Expo-Signature: sig="${signature.toString("base64")}", keyid="${KEY_ID}", alg="${ALGORITHM}"`,
    "",
    text,
    `--${BOUNDARY}--`,
    "",
  ].join("\r\n");
}

// Reads back what pack made, and like the app it takes nothing with a wrong signature.
export function unpack(body: string, certificatePem: string): Answer {
  const [, name, signature, text] = body.match(/^--\S+\r\n[^\r]*name="(\w+)"\r\n[^\r]*\r\nExpo-Signature: sig="([^"]+)"[^\r]*\r\n\r\n([^\r]*)\r\n--\S+--\r\n$/) ?? [];
  if (!text || !signature || (name !== "manifest" && name !== "directive")) throw new Error("Not an answer for a phone");
  const certificate = new X509Certificate(certificatePem);
  const now = Date.now();
  if (now < Date.parse(certificate.validFrom) || now > Date.parse(certificate.validTo)) throw new Error("The certificate is out of date");
  if (!verify("RSA-SHA256", Buffer.from(text), certificate.publicKey, Buffer.from(signature, "base64"))) throw new Error("Incorrect signature");
  return { name, value: JSON.parse(text) } as Answer;
}
