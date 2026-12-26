import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, symlinkSync, writeFileSync, chmodSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { beforeEach, describe, expect, it } from "vitest";
import { applyPatch, whyClosed } from "./patch.mts";

const CODE = "apps/mobile/src/family.ts";
const TEST = "apps/mobile/src/family.test.ts";

let root = "";
const git = (...args: string[]) => execFileSync("git", args, { cwd: root, encoding: "utf8" });
const write = (file: string, text: string) => {
  mkdirSync(dirname(join(root, file)), { recursive: true });
  writeFileSync(join(root, file), text);
};

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "patch-"));
  git("init", "-q");
  git("config", "user.email", "test@example.com");
  git("config", "user.name", "test");
  for (const file of [CODE, TEST, "package.json", "CLAUDE.md", "apps/mobile/src/config.ts"]) write(file, "one\n");
  git("add", ".");
  git("commit", "-qm", "start");
});

/** The patch of whatever `change` does, on top of a good fix. */
function patchOf(change: () => void, good = true): { file: string; sha: string } {
  if (good) {
    write(CODE, "two\n");
    write(TEST, "two\n");
  }
  change();
  git("add", "--all");
  const text = execFileSync("git", ["diff", "--cached", "--binary", "HEAD"], { cwd: root });
  git("reset", "-q", "--hard", "HEAD");
  return given(text);
}
function given(text: string | Buffer) {
  const file = join(mkdtempSync(join(tmpdir(), "given-")), "crash-fix.patch");
  writeFileSync(file, text);
  return { file, sha: createHash("sha256").update(text).digest("hex") };
}
const apply = ({ file, sha }: { file: string; sha: string }) => applyPatch(file, sha, root);

function refused(patch: { file: string; sha: string }, why: string | RegExp) {
  expect(() => apply(patch)).toThrow(why);
  expect(git("status", "--porcelain")).toBe("");
}

describe("a patch that may pass", () => {
  it("changes source and its test", () => {
    const changes = apply(patchOf(() => write("apps/mobile/src/app/(tabs)/new.tsx", "Xin chào\n")));
    expect(changes.map((change) => change.file).sort()).toEqual(["apps/mobile/src/app/(tabs)/new.tsx", TEST, CODE]);
    expect(readFileSync(join(root, CODE), "utf8")).toBe("two\n");
  });
});

describe("a patch that is refused, with nothing left behind", () => {
  it.each([
    ".github/workflows/x.yml", "scripts/crash-fixes/patch.mts", "pnpm-lock.yaml", "package.json", "CLAUDE.md",
    "apps/mobile/app.json", "apps/mobile/certs/certificate.pem", "apps/mobile/plugins/x.ts", "apps/mobile/scripts/x.ts",
    "apps/mobile/vitest.config.mts", "apps/mobile/src/x.js", "apps/mobile/src/package.json", "apps/mobile/src/.npmrc",
    "apps/mobile/src/config.ts", "apps/mobile/src/crash-report.ts", "apps/api/src/privacy-page.ts",
    "packages/shared/src/topics/moon.ts", "apps/web/src/x.ts", "apps/mobile/src-x/x.ts",
  ])("for touching %s", (file) => {
    refused(patchOf(() => write(file, "three\n")), /is not app, api or shared source|is closed to fixes/);
  });

  it("for a link out of the checkout", () => {
    refused(patchOf(() => symlinkSync("/etc/passwd", join(root, "apps/mobile/src/link.ts"))), "is not a plain change");
  });
  it("for writing through a link", () => {
    const patch = patchOf(() => {});
    rmSync(join(root, "apps/mobile/src"), { recursive: true });
    symlinkSync("/tmp", join(root, "apps/mobile/src"));
    git("add", "--all");
    git("commit", "-qm", "link");
    refused(patch, /./);
  });
  it("for making a file a program", () => {
    refused(patchOf(() => chmodSync(join(root, CODE), 0o755)), "is not a plain change");
  });
  it("for deleting a file", () => {
    refused(patchOf(() => rmSync(join(root, "apps/mobile/src/config.ts"))), "is not a plain change");
  });
  it("for moving a file", () => {
    refused(patchOf(() => renameSync(join(root, "CLAUDE.md"), join(root, "apps/mobile/src/claude.ts"))), "is not a plain change");
  });
  it("for a path out of the checkout", () => {
    const out = "../outside.ts";
    refused(given(`diff --git a/${out} b/${out}\nnew file mode 100644\n--- /dev/null\n+++ b/${out}\n@@ -0,0 +1 @@\n+x\n`), /./);
    expect(existsSync(join(root, out))).toBe(false);
  });
  it("for a path into .git", () => {
    const hook = ".git/hooks/pre-commit";
    refused(given(`diff --git a/${hook} b/${hook}\nnew file mode 100644\n--- /dev/null\n+++ b/${hook}\n@@ -0,0 +1 @@\n+x\n`), /./);
    expect(existsSync(join(root, hook))).toBe(false);
  });
  it("for being another patch than Claude's", () => {
    refused({ ...patchOf(() => {}), sha: "0".repeat(64) }, "not the patch");
  });
  it("for having no test, or tests only", () => {
    refused(patchOf(() => write(CODE, "two\n"), false), "has no test");
    refused(patchOf(() => write(TEST, "two\n"), false), "tests only");
  });
  it("for its size", () => {
    refused(patchOf(() => write(CODE, "x\n".repeat(500))), "too many lines");
    refused(patchOf(() => write(CODE, "x".repeat(70_000))), "too big");
    refused(patchOf(() => Array.from({ length: 12 }, (_, i) => write(`apps/mobile/src/n${i}.ts`, "x\n"))), "too many files");
  });
  it.each([
    ["hidden characters", "const a = 1; // \u202e } if (b) {\n"],
    ["like a key", `const key = "sk-ant-${"x".repeat(20)}";\n`],
    ["like a key", `++ "sk-ant-${"x".repeat(20)}";\n`],
    ["switches a check off", "// eslint-disable-next-line\n"],
    ["switches a check off", "it.skip(() => {});\n"],
    ["switches a check off", "// @ts-ignore\n"],
  ])("for something %s", (why, text) => {
    refused(patchOf(() => write(CODE, text)), why);
  });
});

it("names the closed files of the real repository", () => {
  expect(whyClosed("apps/mobile/src/crash-reports-card.tsx")).toBe("is closed to fixes");
  expect(whyClosed("apps/mobile/src/app/[...missing].tsx")).toBe("is not app, api or shared source");
  expect(whyClosed("apps/mobile/src/app/[slug].tsx")).toBeNull();
});
