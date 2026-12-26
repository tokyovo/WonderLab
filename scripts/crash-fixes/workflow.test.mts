import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { answer as answerTool, parseCheck, sandboxed } from "./check.mts";
import { draftBody, whyNot, type Results } from "./offer.mts";
import { SOURCE_FOLDERS } from "./patch.mts";
import { plain, readAnswer } from "./prompt.mts";
import { isProof } from "./proof.mts";
import { ROOT } from "./repo.mts";

const file = (name: string) => readFileSync(join(ROOT, ".github/workflows", name), "utf8");
const workflow = file("crash-fixes.yml");
const jobs = Object.fromEntries(
  workflow
    .slice(workflow.indexOf("\njobs:\n") + 7)
    .split(/^ {2}(?=\w+:$)/m)
    .slice(1)
    .map((text) => [text.slice(0, text.indexOf(":")), text]),
);
const withText = (text: string) => Object.keys(jobs).filter((name) => jobs[name]!.includes(text));

describe("the workflow's rights", () => {
  it("gives each secret to one job", () => {
    expect(withText("secrets.SENTRY_READ_TOKEN")).toEqual(["collect"]);
    expect(withText("secrets.CLAUDE_CODE_OAUTH_TOKEN")).toEqual(["fix"]);
    expect(workflow.match(/\bsecrets\b/g)).toHaveLength(2);
  });
  it("lets no job write that reads a secret or runs the patch", () => {
    expect(withText(": write")).toEqual(["record", "offer"]);
    expect(withText("contents: write")).toEqual(["offer"]);
    expect(withText("pnpm install")).toEqual(["fix", "proof", "checks"]);
    expect(workflow).toContain("\npermissions: {}\n");
    for (const job of Object.values(jobs)) expect(job).toContain("\n    permissions:\n");
  });
  it("runs from main only, when it is switched on, and never two at a time", () => {
    expect(jobs.collect).toContain("if: vars.CRASH_FIXES == 'on' && github.ref == 'refs/heads/main'");
    expect(workflow).toContain("concurrency:\n  group: crash-fixes\n  cancel-in-progress: false\n");
    expect(workflow).not.toContain("pull_request:");
  });
  it.each(["crash-fixes.yml", "mobile-e2e.yml"])("pins every action of %s to a commit", (name) => {
    for (const [, action] of file(name).matchAll(/uses: (\S+)/g)) expect(action).toMatch(/^\.\/|@[0-9a-f]{40}$/);
  });
  it("puts no value into a shell line", () => {
    for (const [, line] of workflow.matchAll(/run: (.*)/g)) expect(line).not.toMatch(/\$\{\{(?! matrix\.check \}\})/);
  });
  it("gives Claude no shell and no network", () => {
    expect(jobs.fix).toContain('--tools "Read,Glob,Grep,Edit,Write"');
    expect(jobs.fix).toContain("--permission-mode dontAsk");
    expect(jobs.fix).toContain("github_token: ${{ github.token }}");
  });
  it("lets Claude edit what a patch may touch, and nothing else", () => {
    const allowed = /--allowedTools "(.*)"/.exec(jobs.fix!)![1];
    expect(allowed).toBe(
      [...SOURCE_FOLDERS.map((folder) => `Edit(${folder}/**)`), "mcp__checks__check"].join(","),
    );
  });
});

describe("Claude's one tool", () => {
  const check = (kind: string, ...paths: string[]) => parseCheck({ kind, paths });
  it("takes a package or its test files", () => {
    expect(check("types", "apps/mobile")?.command.slice(1)).toEqual(["--noEmit"]);
    expect(check("test", "packages/shared")?.command.slice(1)).toEqual(["run"]);
    expect(check("test", "apps/mobile/src/family.test.ts")).toMatchObject({ cwd: "apps/mobile" });
  });
  it.each([
    [null],
    [{ kind: "test" }],
    [{ kind: "test", paths: [] }],
    [{ kind: "test", paths: [["apps/mobile"]] }],
    [{ kind: "test", paths: ["apps/web"] }],
    [{ kind: "run", paths: ["apps/mobile"] }],
    [{ kind: "types", paths: ["apps/mobile", "--build"] }],
    [{ kind: "test", paths: ["apps/mobile/src/family.ts"] }],
    [{ kind: "test", paths: ["apps/mobile/src/family.test.ts", "--config=/tmp/x"] }],
    [{ kind: "test", paths: ["apps/mobile/src/family.test.ts", "apps/api/src/handler.test.ts"] }],
    [{ kind: "test", paths: ["apps/mobile/src/../../../x.test.ts"] }],
    [{ kind: "test", paths: ["apps/mobile/src/not-there.test.ts"] }],
  ])("refuses %j", (input) => {
    expect(parseCheck(input)).toBeNull();
  });
  it("starts nothing for a refused call", () => {
    const started = () => { throw new Error("started"); };
    const call = { id: 1, method: "tools/call", params: { name: "check", arguments: { kind: "test", paths: ["/etc"] } } };
    expect(answerTool(call, started)).toMatchObject({ result: { isError: true } });
  });
  it("runs with an empty environment and nothing to write to", () => {
    const args = sandboxed(check("test", "apps/mobile")!);
    expect(args).toEqual(expect.arrayContaining(["--unshare-all", "--clearenv"]));
    expect(args).not.toContain("--bind");
    expect(args).not.toContain("--share-net");
  });
});

describe("Claude's words on a public page", () => {
  it("cannot leave their block, link or show a key", () => {
    const words = plain("```\n@everyone <img src=x> see https://evil.example/?k=1 and sk-ant-oat01-abc \u202e done");
    expect(words).not.toMatch(/`|https|evil|sk-ant|\n@|\u202e/);
    expect(plain("a ".repeat(5000)).length).toBeLessThan(1300);
  });
  it.each(["", "null", "[]", "{", '{"outcome":"merged"}'])("count as no fix when the answer is %j", (raw) => {
    expect(readAnswer(raw).outcome).toBe("not_fixed");
  });
});

describe("a draft", () => {
  const good: Results = { fix: "success", proof: "success", checks: "success", emulator: "success" };
  const answer = readAnswer('{"outcome":"fixed","cause":"c","change":"d","not_tested":"n"}');
  it("needs every job, and the emulator when the app changed", () => {
    expect(whyNot(answer, good, true)).toBeNull();
    expect(whyNot(answer, { ...good, emulator: "skipped" }, false)).toBeNull();
    expect(whyNot(answer, { ...good, emulator: "skipped" }, true)).toContain("emulator");
    for (const job of ["fix", "proof", "checks"] as const) {
      for (const result of ["failure", "cancelled", "skipped"] as const) {
        expect(whyNot(answer, { ...good, [job]: result }, false)).not.toBeNull();
      }
    }
  });
  it("says so when the emulator did not run", () => {
    const report = {
      sentryId: "1", type: "TypeError", version: "1.0.0", build: 6, commit: "a".repeat(40), code: "from the APK",
      phones: "store", events: 1, firstSeen: "2026-12-26", places: [{ file: "apps/api/src/handler.ts", line: 3, func: null }],
    } as const;
    const body = draftBody(12, { ...report, places: [...report.places] }, answer, false, "https://github.com/run");
    expect(body).toContain("Fixes #12.");
    expect(body).toContain("emulator flows were not run");
  });
  it("needs a test that failed, not one that did not load", () => {
    expect(isProof([{ passed: false, failedTests: 1 }], [{ passed: true, failedTests: 0 }])).toBe(true);
    expect(isProof([{ passed: false, failedTests: 0 }], [{ passed: true, failedTests: 0 }])).toBe(false);
    expect(isProof([{ passed: true, failedTests: 0 }], [{ passed: true, failedTests: 0 }])).toBe(false);
    expect(isProof([{ passed: false, failedTests: 1 }], [{ passed: false, failedTests: 1 }])).toBe(false);
  });
});
