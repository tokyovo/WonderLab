import { describe, expect, it } from "vitest";
import type { Comment, GitHub, Issue } from "./github.mts";
import { FIXES_PER_DAY, NEW_ISSUES_PER_DAY, TRIED_LABEL } from "./limits.mts";
import { record } from "./record.mts";
import type { CrashReport } from "./report.mts";

const NOW = new Date("2026-12-27T12:00:00Z");
const hours = (n: number) => new Date(NOW.getTime() + n * 3_600_000);

const crash = (sentryId: string, over: Partial<CrashReport> = {}): CrashReport => ({
  sentryId,
  type: "TypeError",
  version: "1.0.0",
  build: 6,
  commit: "a".repeat(40),
  code: "from the APK",
  phones: "store",
  events: 1,
  firstSeen: "2026-12-26",
  places: [{ file: "apps/mobile/src/family.ts", line: 3, func: null }],
  ...over,
});

class FakeGitHub implements GitHub {
  now = NOW;
  all: Issue[] = [];
  comments: Comment[] = [];
  issues = async () => structuredClone(this.all);
  commentsSince = async () => structuredClone(this.comments);
  createDraft = async () => "";
  createIssue = async (_: string, body: string, label: string) => this.add({ body, labels: [label] });
  addLabel = async (number: number, label: string) => void this.all.find((each) => each.number === number)!.labels.push(label);
  comment = async (_: number, body: string) =>
    void this.comments.push({ ours: true, body, createdAt: this.now.toISOString() });
  add(over: Partial<Issue>): number {
    const number = this.all.length + 1;
    this.all.push({ number, open: true, ours: true, body: "", labels: [], createdAt: this.now.toISOString(), ...over });
    return number;
  }
}

const run = (github: FakeGitHub, reports: CrashReport[], now = NOW, mayFix = true) => {
  github.now = now;
  return record(github, reports, { now, runUrl: "https://github.com/run", mayFix });
};

describe("never two issues", () => {
  it("makes one, however often a run repeats", async () => {
    const github = new FakeGitHub();
    for (let i = 0; i < 4; i++) await run(github, [crash("1"), crash("2")], hours(i * 4));
    expect(github.all).toHaveLength(2);
  });

  it("makes one when Sentry names the same issue twice", async () => {
    const github = new FakeGitHub();
    await run(github, [crash("1"), crash("1")]);
    expect(github.all).toHaveLength(1);
  });

  it("makes no second when a run died after the first", async () => {
    const github = new FakeGitHub();
    const { addLabel } = github;
    github.addLabel = async () => { throw new Error("GitHub answered 502"); };
    await expect(run(github, [crash("1")])).rejects.toThrow("502");
    github.addLabel = addLabel;
    await run(github, [crash("1")], hours(4));
    expect(github.all).toHaveLength(1);
  });

  it("leaves a closed one closed", async () => {
    const github = new FakeGitHub();
    await run(github, [crash("1")]);
    github.all[0]!.open = false;
    github.all[0]!.labels = [];
    expect(await run(github, [crash("1")], hours(30))).toBeNull();
    expect(github.all).toHaveLength(1);
  });

  it("does not take 1 for 11", async () => {
    const github = new FakeGitHub();
    await run(github, [crash("11")]);
    await run(github, [crash("1")]);
    expect(github.all).toHaveLength(2);
  });

  it("is not fooled by a stranger who writes our mark into an issue", async () => {
    const github = new FakeGitHub();
    github.add({ ours: false, body: "<!-- wonderlab-crash 1 -->" });
    expect(await run(github, [crash("1")])).toMatchObject({ issue: 2 });
  });

  it("does not let a flood of invented crashes fill the page", async () => {
    const github = new FakeGitHub();
    const flood = Array.from({ length: 50 }, (_, i) => crash(String(i + 1)));
    await run(github, flood);
    await run(github, flood, hours(4));
    expect(github.all).toHaveLength(NEW_ISSUES_PER_DAY);
    await run(github, flood, hours(25));
    expect(github.all).toHaveLength(2 * NEW_ISSUES_PER_DAY);
  });
});

describe("what Claude gets to fix", () => {
  it("is each crash once, and two a day", async () => {
    const github = new FakeGitHub();
    const reports = ["1", "2", "3"].map((id) => crash(id));
    const got = [];
    for (let i = 0; i < 12; i++) got.push((await run(github, reports, hours(i * 4)))?.report.sentryId ?? null);
    expect(got.slice(0, 6).filter(Boolean)).toHaveLength(FIXES_PER_DAY);
    expect(got.filter(Boolean)).toEqual(["1", "2", "3"]);
  });

  it("is nothing when a run is started again", async () => {
    const github = new FakeGitHub();
    expect(await run(github, [crash("1")], NOW, false)).toBeNull();
    expect(github.all[0]!.labels).not.toContain(TRIED_LABEL);
  });

  it("is no crash outside our source", async () => {
    const github = new FakeGitHub();
    expect(await run(github, [crash("1", { type: "SIGSEGV", places: [] })])).toBeNull();
    expect(github.all).toHaveLength(1);
  });

  it("is not held up by strangers who write our mark into comments", async () => {
    const github = new FakeGitHub();
    const comment = { ours: false, body: "<!-- wonderlab-crash-try -->", createdAt: NOW.toISOString() };
    github.comments = [comment, comment, comment];
    expect(await run(github, [crash("1")])).not.toBeNull();
  });

  it("counts a try before it starts, and starts nothing that it could not count", async () => {
    const github = new FakeGitHub();
    github.comment = async () => { throw new Error("GitHub answered 403"); };
    await expect(run(github, [crash("1")])).rejects.toThrow("403");
    expect(github.all[0]!.labels).toContain(TRIED_LABEL);
  });
});
