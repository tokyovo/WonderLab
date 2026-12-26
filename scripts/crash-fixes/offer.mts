// Job 5. Pushes the patch as a branch and opens a draft, or says on the issue
// why there is none. Starts nothing that the patch brings.
import { execFileSync } from "node:child_process";
import { gitHubFromEnv } from "./github.mts";
import { applyFromEnv } from "./patch.mts";
import { readAnswer, type Answer } from "./prompt.mts";
import { placeText } from "./record.mts";
import { sentryLink, type CrashReport } from "./report.mts";
import { isStarted, ROOT } from "./repo.mts";

export type JobResult = "success" | "failure" | "cancelled" | "skipped";
export interface Results {
  fix: JobResult;
  proof: JobResult;
  checks: JobResult;
  emulator: JobResult;
}

const block = (words: string) => `\`\`\`text\n${words}\n\`\`\``;

/** Null when the patch may be offered. */
export function whyNot(answer: Answer, results: Results, touchesApp: boolean): string | null {
  if (results.fix !== "success") return "Claude's run ended early, at its limit or with an error.";
  if (answer.outcome === "not_reproduced") return "Claude could not make the fault happen in a test, so it changed nothing.";
  if (answer.outcome === "not_fixed") return "Claude found no fix that it could stand behind.";
  if (results.proof !== "success") return "The patch was refused, or its test does not fail without the fix and pass with it.";
  if (results.checks !== "success") return "With the patch the types, the lint or the tests fail.";
  if (touchesApp && results.emulator !== "success") return "With the patch the flows on the emulator fail.";
  return null;
}

export function draftBody(issue: number, report: CrashReport, answer: Answer, touchesApp: boolean, runUrl: string): string {
  return [
    `Fixes #${issue}. Made by Claude from [a report in Sentry](${sentryLink(report)}); nobody has read it yet.`,
    "",
    `**The crash:** ${report.type}${report.places[0] ? ` at \`${placeText(report.places[0])}\`` : ""}, version ${report.version} (${report.build})`,
    "",
    "**What was wrong, in Claude's words**",
    block(answer.cause),
    "**What changed**",
    block(answer.change),
    `**Tested** in [this run](${runUrl})`,
    "- The new test fails on main and passes with the fix",
    "- Types, lint and all tests",
    touchesApp ? "- The Maestro flows on an Android emulator" : "- The emulator flows were not run, because the app did not change",
    "",
    "**Not tested**",
    "- The phone and the moment of the real crash. A report can be invented, so read whether the fault can really happen",
    block(answer.not_tested),
    "Merging publishes nothing. The app update and the Sentry issue stay with the owner.",
    "",
    "🤖 Generated with [Claude Code](https://claude.com/claude-code)",
  ].join("\n");
}

if (isStarted(import.meta.url)) {
  const env = process.env;
  const issue = Number(env.ISSUE);
  const report = JSON.parse(env.REPORT!) as CrashReport;
  const answer = readAnswer(env.ANSWER ?? "");
  const results = JSON.parse(env.RESULTS!) as Results;
  const touchesApp = env.TOUCHES_APP === "true";
  const github = gitHubFromEnv();

  const why = whyNot(answer, results, touchesApp);
  if (why) {
    const said = env.ANSWER ? `\n\n${block(answer.cause)}` : "";
    await github.comment(issue, `No fix is offered. ${why} See [the run](${env.RUN_URL}).${said}\n\nTake the label off for one more try.`);
    process.exit(0);
  }

  applyFromEnv();
  const git = (args: string[]) => execFileSync("git", args, { cwd: ROOT, stdio: "inherit" });
  const branch = `crash-fix/${issue}-${env.GITHUB_RUN_ID}`;
  const title = `fix: ${report.type} in ${report.places[0]!.file.split("/").at(-1)}`;
  git(["switch", "--create", branch]);
  git([
    "-c", "user.name=github-actions[bot]",
    "-c", "user.email=41898282+github-actions[bot]@users.noreply.github.com",
    "commit", "--no-verify", "-m", title,
    "-m", `Refs #${issue}`,
    "-m", "Co-Authored-By: Claude <noreply@anthropic.com>",
  ]);
  git(["push", "origin", `HEAD:refs/heads/${branch}`]);
  try {
    const url = await github.createDraft(branch, title, draftBody(issue, report, answer, touchesApp, env.RUN_URL!));
    await github.comment(issue, `A fix is ready to read: ${url}`);
  } catch (error) {
    await github.comment(issue, `A tested fix is on the branch \`${branch}\`, but GitHub did not let the workflow open a pull request.`);
    throw error;
  }
}
