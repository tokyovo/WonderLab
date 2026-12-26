// Puts a patch into a clean checkout, or refuses it. Every job that uses the
// patch goes through here first, and trusts no other job's word for it.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { PATCH_BYTES, PATCH_FILES, PATCH_LINES } from "./limits.mts";
import { isStarted, ROOT } from "./repo.mts";

/** The only folders a fix may touch. Also what the workflow lets Claude edit. */
export const SOURCE_FOLDERS = ["apps/mobile/src", "apps/api/src", "packages/shared/src"];
// Inside them: what the library says, and what the app promises about privacy.
const CLOSED =
  /^(?:packages\/shared\/src\/(?:topics|wonders)\/|apps\/api\/src\/privacy|apps\/mobile\/src\/(?:config|crash-report))/;
const PLAIN_FILE = "100644";

export interface Change {
  file: string;
  isTest: boolean;
}

export function whyClosed(file: string): string | null {
  const inside = SOURCE_FOLDERS.some((folder) => file.startsWith(`${folder}/`));
  if (!inside || !/^[\w()[\]./-]+\.tsx?$/.test(file) || file.includes("..")) return "is not app, api or shared source";
  return CLOSED.test(file) ? "is closed to fixes" : null;
}

const isTest = (file: string) => /\.test\.tsx?$/.test(file);

/** Applies the patch to the index and the files of `root`. Throws, with the
 *  checkout put back, when anything in it is not allowed. */
export function applyPatch(patch: string, sha256: string, root = ROOT): Change[] {
  const git = (args: string[], input?: string | Buffer) =>
    execFileSync("git", args, { cwd: root, encoding: "utf8", ...(input && { input }), stdio: ["pipe", "pipe", "ignore"] });

  const bytes = readFileSync(patch);
  if (createHash("sha256").update(bytes).digest("hex") !== sha256) throw new Error("This is not the patch Claude made");
  if (bytes.length > PATCH_BYTES) throw new Error("The patch is too big");
  if (git(["status", "--porcelain", "--untracked-files=no"])) throw new Error("The checkout is not clean");

  try {
    git(["apply", "--index", "--whitespace=nowarn", "-"], bytes);
    // Judged by what git now holds, not by what the patch text claims.
    const raw = git(["diff", "--cached", "--raw", "-z", "--no-renames", "HEAD"]).split("\0").filter(Boolean);
    const changes: Change[] = [];
    for (let i = 0; i < raw.length; i += 2) {
      const [oldMode, mode, , , status] = raw[i]!.slice(1).split(" ");
      const file = raw[i + 1]!;
      const plainChange = status === "A" || (status === "M" && oldMode === PLAIN_FILE);
      if (!plainChange || mode !== PLAIN_FILE) throw new Error(`${JSON.stringify(file)} is not a plain change`);
      const why = whyClosed(file);
      if (why) throw new Error(`${JSON.stringify(file)} ${why}`);
      changes.push({ file, isTest: isTest(file) });
    }
    if (changes.length === 0) throw new Error("The patch changes nothing");
    if (changes.length > PATCH_FILES) throw new Error("The patch changes too many files");
    if (changes.every((change) => change.isTest)) throw new Error("The patch changes tests only");
    if (!changes.some((change) => change.isTest)) throw new Error("The patch has no test");

    let inHunk = false;
    const lines = git(["diff", "--cached", "--unified=0", "--no-ext-diff", "--no-textconv", "HEAD"])
      .split("\n")
      .filter((line) => {
        if (line.startsWith("diff --git ")) inHunk = false;
        if (line.startsWith("@@ ")) inHunk = true;
        return inHunk && /^[+-]/.test(line);
      });
    if (lines.length > PATCH_LINES) throw new Error("The patch changes too many lines");
    const added = lines.filter((line) => line.startsWith("+")).join("\n");
    // Characters that make code read otherwise than it runs, and keys.
    if (/[\p{Cc}\p{Cf}\p{Co}]/u.test(added.replace(/[\n\t]/g, ""))) throw new Error("The patch has hidden characters");
    if (/sk-ant-|gh[a-z]_\w{20}|github_pat_|sntry[su]_/.test(added)) throw new Error("The patch holds something like a key");
    if (/eslint-disable|@ts-(?:ignore|expect-error|nocheck)|\.(?:skip|only|todo)\b/.test(added)) {
      throw new Error("The patch switches a check off");
    }
    return changes;
  } catch (error) {
    git(["reset", "--hard", "--quiet", "HEAD"]);
    throw error;
  }
}

export function applyFromEnv(): Change[] {
  const changes = applyPatch(resolve(process.env.PATCH_FILE!), process.env.PATCH_SHA256!);
  console.log(changes.map((change) => change.file).join("\n"));
  return changes;
}

if (isStarted(import.meta.url)) applyFromEnv();
