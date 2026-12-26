// Job 4. Claude's own test must fail on main and pass with the fix. Otherwise
// the test shows nothing, whatever the pull request says.
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { applyFromEnv, SOURCE_FOLDERS, type Change } from "./patch.mts";
import { isStarted, ROOT } from "./repo.mts";

interface Result {
  passed: boolean;
  failedTests: number;
}

/** A test file that cannot even load has no failed test, so it proves nothing. */
export function isProof(before: Result[], after: Result[]): boolean {
  return before.some((each) => each.failedTests > 0) && after.every((each) => each.passed);
}

function runTests(changes: Change[]): Result[] {
  const files = changes.filter((change) => change.isTest).map((change) => change.file);
  return SOURCE_FOLDERS.map((folder) => dirname(folder)).flatMap((owner) => {
    const mine = files.filter((file) => file.startsWith(`${owner}/`)).map((file) => file.slice(owner.length + 1));
    if (mine.length === 0) return [];
    const out = join(mkdtempSync(join(tmpdir(), "proof-")), "result.json");
    spawnSync("node_modules/.bin/vitest", ["run", ...mine, "--reporter=default", "--reporter=json", `--outputFile.json=${out}`], {
      cwd: join(ROOT, owner),
      stdio: "inherit",
    });
    const { success, numFailedTests } = JSON.parse(readFileSync(out, "utf8")) as { success: boolean; numFailedTests: number };
    return [{ passed: success, failedTests: numFailedTests }];
  });
}

if (isStarted(import.meta.url)) {
  const git = (args: string[], input?: string) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8", ...(input && { input }) });
  const changes = applyFromEnv();
  const fix = git(["diff", "--cached", "--binary", "HEAD", "--", ...changes.filter((change) => !change.isTest).map((change) => change.file)]);
  git(["apply", "--index", "-R", "-"], fix);
  console.log("Without the fix:");
  const before = runTests(changes);
  git(["apply", "--index", "-"], fix);
  console.log("With the fix:");
  const after = runTests(changes);
  if (!isProof(before, after)) {
    console.error("The test does not fail without the fix, or does not pass with it");
    process.exit(1);
  }
}
