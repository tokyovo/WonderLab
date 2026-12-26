// Job 1. Asks Sentry for unresolved issues and passes on parsed reports only.
// The one place that holds the Sentry token.
import { appendFileSync } from "node:fs";
import { SENTRY_ISSUES_READ, SENTRY_PROJECT_ID, SENTRY_URL } from "./limits.mts";
import { gitRepo } from "./repo.mts";
import { parseCrash, sentryIdOf, type CrashReport } from "./report.mts";

async function ask(path: string): Promise<unknown> {
  const response = await fetch(`${SENTRY_URL}${path}`, {
    headers: { Authorization: `Bearer ${process.env.SENTRY_READ_TOKEN}` },
    redirect: "error",
    signal: AbortSignal.timeout(30_000),
  });
  // The answer's own text stays out of the public log.
  if (!response.ok) throw new Error(`Sentry answered ${response.status}`);
  return response.json();
}

const query = new URLSearchParams({
  project: SENTRY_PROJECT_ID,
  query: "is:unresolved issue.category:error",
  sort: "freq",
  limit: String(SENTRY_ISSUES_READ),
});
const issues = await ask(`/issues/?${query}`);
if (!Array.isArray(issues)) throw new Error("Sentry did not answer with a list");

const repo = gitRepo();
const reports: CrashReport[] = [];
for (const issue of issues.slice(0, SENTRY_ISSUES_READ)) {
  const id = sentryIdOf(issue);
  if (!id) continue;
  const parsed = parseCrash(issue, await ask(`/issues/${id}/events/latest/`), repo);
  if (parsed.ok) reports.push(parsed.report);
  console.log(`${id}: ${parsed.ok ? "passed on" : `skipped, ${parsed.why}`}`);
}
const line = `reports=${JSON.stringify(reports)}\n`;
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, line);
else console.log(line);
