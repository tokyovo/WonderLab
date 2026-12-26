// New versions of the Android app's JavaScript and pictures, for the phones that
// have the app. It speaks the Expo Updates protocol, version 1:
// https://docs.expo.dev/technical-specs/expo-updates-1/
//
// scripts/publish-app-update.ts writes each answer in full, signature included,
// so a request only finds a file and sends it. The app takes nothing that is not
// signed with our key, and this server does not have the key.
//
// A phone may send which version it runs. None of it is read here except the
// runtime version, and nothing is kept.

export type UpdateFile = { readonly body: ReadableStream | Uint8Array<ArrayBuffer> | null; readonly headers: Headers };

export type UpdateFiles = {
  // No body when the phone already has this file: asked holds its If-None-Match.
  get(key: string, asked: Headers): Promise<UpdateFile | null>;
};

export function cloudUpdates(bucket: R2Bucket): UpdateFiles {
  return {
    async get(key, asked) {
      const found = await bucket.get(key, { onlyIf: asked });
      if (!found) return null;
      const headers = new Headers({ ETag: found.httpEtag });
      found.writeHttpMetadata(headers);
      return { body: "body" in found ? found.body : null, headers };
    },
  };
}

// The answer that phones with these native parts get now.
export const liveKey = (runtimeVersion: string): string => `android/${runtimeVersion}/live`;
// The same answer under its own name, for the way back.
export const answerKey = (runtimeVersion: string, id: string): string => `android/${runtimeVersion}/${id}`;
// Named after what is in it, so a file never changes.
export const fileKey = (sha256: string): string => `files/${sha256}`;

const FILES = "/api/app-updates/files/";
export const filePath = (sha256: string): string => `${FILES}${sha256}`;

const refuse = (status: number, message: string) => new Response(message, { status, headers: { "Cache-Control": "no-store" } });

// Null for an address that is not one of these.
export async function answerAppUpdates(request: Request, files: UpdateFiles): Promise<Response | null> {
  const { pathname } = new URL(request.url);
  if (request.method !== "GET") return null;

  if (pathname === "/api/app-updates/manifest") {
    const runtimeVersion = request.headers.get("Expo-Runtime-Version") ?? "";
    if (request.headers.get("Expo-Protocol-Version") !== "1") return refuse(406, "Only version 1 of the protocol");
    if (request.headers.get("Expo-Platform") !== "android") return refuse(400, "Only Android");
    if (!/^[0-9a-f]{16}$/.test(runtimeVersion)) return refuse(400, "Unknown runtime version");
    const headers = { "Expo-Protocol-Version": "1", "Expo-Sfv-Version": "0", "Cache-Control": "private, max-age=0" };
    const live = await files.get(liveKey(runtimeVersion), request.headers);
    // Nothing published for these native parts: the app stays as it is.
    if (!live) return new Response(null, { status: 204, headers });
    for (const [name, value] of Object.entries(headers)) live.headers.set(name, value);
    return new Response(live.body, { status: live.body ? 200 : 304, headers: live.headers });
  }

  const sha256 = pathname.startsWith(FILES) ? pathname.slice(FILES.length) : "";
  if (!/^[0-9a-f]{64}$/.test(sha256)) return null;
  const file = await files.get(fileKey(sha256), new Headers());
  if (!file) return refuse(404, "No such file");
  file.headers.set("Cache-Control", "public, max-age=31536000, immutable");
  // What is compressed was compressed before it was stored.
  return new Response(file.body, { headers: file.headers, ...(file.headers.has("Content-Encoding") ? { encodeBody: "manual" as const } : {}) });
}
