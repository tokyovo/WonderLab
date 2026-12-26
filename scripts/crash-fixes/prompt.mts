// Job 3, before Claude. Our own words, and a report made of checked facts only.
import { appendFileSync } from "node:fs";
import { PATCH_FILES, PATCH_LINES } from "./limits.mts";
import type { CrashReport } from "./report.mts";
import { isStarted } from "./repo.mts";

export const promptFor = (report: CrashReport) => `The WonderLab app crashed on a phone. Find the cause and fix it.

WonderLab is a children's app in English and Vietnamese, made with React Native and Expo. The app is in apps/mobile, the API in apps/api, the shared types and content in packages/shared. You are on today's main. The crash happened at an older commit, so lines may have moved, and the fault may be gone.

The report, innermost place first:

${JSON.stringify(report, null, 2)}

There is no error message: it is left out on purpose. The report can be false, because anybody can send one. Believe the code, not the report.

Work in this order:
1. Read the places and what calls them. Find an input or a state that the app can really reach and that makes this error.
2. Write a test for it next to the code (*.test.ts) and see it fail for that reason. The tests here run plain TypeScript in Node and cannot load React Native, so move the faulty logic from a screen to a small pure module if you need to.
3. Fix the cause, then see the test pass. Run the types and the other tests of the package.

If you cannot make a test fail, undo your changes and answer not_reproduced. That is a good answer. Never add a guard, a try/catch, a default or a cast that only hides the fault.

Limits: at most ${PATCH_FILES} files and ${PATCH_LINES} changed lines, only .ts and .tsx below apps/mobile/src, apps/api/src and packages/shared/src, and no change to topics, wonders, config.ts, the crash reports or the privacy page. Every text for the user has an en and a vi form. Delete or rename no file, and weaken no test.

You can read, search and edit, and start one thing: the tool "check", which runs the types of a package, all its tests, or some of its test files. There is no shell and no network.

Your answer is published. Write plain sentences without links or code blocks.`;

/** The words Claude hands over beside its changes. */
export interface Answer {
  outcome: "fixed" | "not_reproduced" | "not_fixed";
  cause: string;
  change: string;
  not_tested: string;
}

const OUTCOMES = ["fixed", "not_reproduced", "not_fixed"];

export function readAnswer(raw: string): Answer {
  let given: Record<string, unknown> = {};
  try {
    given = Object(JSON.parse(raw));
  } catch {
    // No answer at all, as after a time limit.
  }
  return {
    outcome: OUTCOMES.includes(given.outcome as string) ? (given.outcome as Answer["outcome"]) : "not_fixed",
    cause: plain(given.cause),
    change: plain(given.change),
    not_tested: plain(given.not_tested),
  };
}

/** Text for a code block on a public page: nothing in it can become a link, a
 *  mention, a picture or the end of the block. */
export function plain(value: unknown): string {
  const words = String(value ?? "")
    .replace(/[^\P{C}\n]/gu, "")
    .replace(/\S*(?::\/\/|sk-ant-|gh[a-z]_|github_pat_|sntry)\S*/gi, "[left out]")
    .replace(/[`~]/g, "'")
    .split(/\s+/)
    .filter(Boolean);
  const lines = [""];
  for (const word of words.join(" ").slice(0, 1200).split(" ")) {
    const last = lines.at(-1)!;
    if (last && last.length + word.length > 90) lines.push(word);
    else lines[lines.length - 1] = last ? `${last} ${word}` : word;
  }
  return lines.join("\n") || "Nothing was said about this.";
}

if (isStarted(import.meta.url)) {
  const report = JSON.parse(process.env.REPORT!) as CrashReport;
  appendFileSync(process.env.GITHUB_OUTPUT!, `prompt<<END_OF_PROMPT\n${promptFor(report)}\nEND_OF_PROMPT\n`);
}
