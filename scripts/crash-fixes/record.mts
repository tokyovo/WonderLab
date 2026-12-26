// Job 2. One GitHub issue for each Sentry issue, and at most one crash to fix.
import { appendFileSync } from "node:fs";
import { gitHubFromEnv, type GitHub, type Issue } from "./github.mts";
import { CRASH_LABEL, FIXES_PER_DAY, NEW_ISSUES_PER_DAY, TRIED_LABEL } from "./limits.mts";
import { sentryLink, type CrashReport } from "./report.mts";
import { isStarted } from "./repo.mts";

const DAY_MS = 24 * 60 * 60 * 1000;
const TRY_MARK = "<!-- wonderlab-crash-try -->";
const crashMark = (sentryId: string) => `<!-- wonderlab-crash ${sentryId} -->`;

export interface ToFix {
  issue: number;
  report: CrashReport;
}

/** Runs one at a time: the workflow's concurrency group sees to it. */
export async function record(
  github: GitHub,
  reports: CrashReport[],
  { now, runUrl, mayFix }: { now: Date; runUrl: string; mayFix: boolean },
): Promise<ToFix | null> {
  const dayAgo = new Date(now.getTime() - DAY_MS);
  const recent = ({ createdAt }: { createdAt: string }) => new Date(createdAt) > dayAgo;

  const known = new Map<string, Issue>();
  const ours = (await github.issues()).filter((issue) => issue.ours);
  for (const issue of ours) {
    const id = /^<!-- wonderlab-crash (\d{1,20}) -->/.exec(issue.body)?.[1];
    if (id) known.set(id, issue);
  }

  let mayCreate = NEW_ISSUES_PER_DAY - [...known.values()].filter(recent).length;
  for (const report of reports) {
    if (known.has(report.sentryId) || mayCreate <= 0) continue;
    const body = issueBody(report);
    const number = await github.createIssue(issueTitle(report), body, CRASH_LABEL);
    known.set(report.sentryId, {
      number, body, open: true, ours: true, labels: [CRASH_LABEL], createdAt: now.toISOString(),
    });
    mayCreate--;
  }

  if (!mayFix) return null;
  const tries = (await github.commentsSince(dayAgo)).filter(
    (comment) => comment.ours && recent(comment) && comment.body.startsWith(TRY_MARK),
  );
  if (tries.length >= FIXES_PER_DAY) return null;

  for (const report of reports) {
    const issue = known.get(report.sentryId);
    if (!issue?.open || issue.labels.includes(TRIED_LABEL) || report.places.length === 0) continue;
    // Counted before it starts, so a run that dies half way is a try as well.
    await github.addLabel(issue.number, TRIED_LABEL);
    await github.comment(issue.number, `${TRY_MARK}\nClaude looks for the cause in [this run](${runUrl}).`);
    return { issue: issue.number, report };
  }
  return null;
}

const issueTitle = ({ type, places: [place] }: CrashReport) =>
  `Crash: ${type}${place ? ` in ${place.file.split("/").at(-1)}` : ""}`;

export const placeText = ({ file, line, func }: CrashReport["places"][number]) =>
  `${file}:${line}${func ? ` (${func})` : ""}`;

export function issueBody(report: CrashReport): string {
  const places = report.places.map((place) => `- \`${placeText(place)}\``);
  return [
    crashMark(report.sentryId),
    `The app crashed with **${report.type}**.`,
    "",
    ...(places.length
      ? ["Where, innermost first, at the commit below:", "", ...places]
      : ["No part of the report points into our TypeScript, so Claude does not try to fix it."]),
    "",
    `- Version ${report.version} (${report.build}), with code ${report.code}`,
    `- Commit ${report.commit}`,
    `- Phones: ${report.phones}`,
    `- ${report.events} reports when this was written, the first on ${report.firstSeen}`,
    `- [The report in Sentry](${sentryLink(report)}), for the owner`,
    "",
    "The crash's own message is left out on purpose: anybody can send us a report, and this page is public.",
  ].join("\n");
}

if (isStarted(import.meta.url)) {
  const { REPORTS, RUN_URL, RUN_ATTEMPT, GITHUB_OUTPUT } = process.env;
  const chosen = await record(gitHubFromEnv(), JSON.parse(REPORTS!) as CrashReport[], {
    now: new Date(),
    runUrl: RUN_URL!,
    // Starting a run again must not become a second try.
    mayFix: RUN_ATTEMPT === "1",
  });
  if (chosen) appendFileSync(GITHUB_OUTPUT!, `issue=${chosen.issue}\nreport=${JSON.stringify(chosen.report)}\n`);
  console.log(chosen ? `to fix: #${chosen.issue}` : "nothing to fix");
}
