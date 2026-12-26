import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = resolve(fileURLToPath(import.meta.url), "../../..");

/** Whether this file was started itself, and not loaded by a test. */
export const isStarted = (url: string) => process.argv[1] === fileURLToPath(url);

/** What the parser asks our history. */
export interface Repo {
  /** Whether main holds this commit. Being on GitHub is not enough: a commit
   *  that a stranger pushed to a fork can be read through our repository too. */
  isOnMain(commit: string): boolean;
  /** The file as it was at that commit, or null. */
  fileAt(commit: string, path: string): string | null;
  /** Every app version that app.json had up to that commit. */
  versionsUntil(commit: string): string[];
}

function git(args: string[]): string {
  return execFileSync("git", args, {
    cwd: ROOT,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    stdio: ["ignore", "pipe", "ignore"],
  });
}

function gitOrNull(args: string[]): string | null {
  try {
    return git(args);
  } catch {
    return null;
  }
}

const APP_JSON = "apps/mobile/app.json";

/** `main` is the ref to trust: `HEAD` in the workflow, which runs from main only. */
export function gitRepo(main = "HEAD"): Repo {
  const fileAt = (commit: string, path: string) => gitOrNull(["show", `${commit}:${path}`]);
  return {
    isOnMain: (commit) => gitOrNull(["merge-base", "--is-ancestor", commit, main]) !== null,
    fileAt,
    versionsUntil: (commit) =>
      git(["log", "--format=%H", commit, "--", APP_JSON])
        .split("\n")
        .filter(Boolean)
        .flatMap((each) => /"version": "(\d+\.\d+\.\d+)"/.exec(fileAt(each, APP_JSON) ?? "")?.[1] ?? []),
  };
}
