// Turns what Sentry stores into the few facts the rest of the workflow may see.
//
// The address that takes our crashes is public, so anybody can send a crash
// that never happened, with any text in any field. Nothing is passed on because
// it looks harmless: a value goes through only if it is on a list here, is a
// number or a date, or is found in our own history.
import { PLACES_KEPT, SENTRY_ISSUE_PAGE, SENTRY_PROJECT_ID } from "./limits.mts";
import type { Repo } from "./repo.mts";

const ERROR_TYPES = [
  "Error", "AggregateError", "EvalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError",
  "AbortError", "Invariant Violation",
  "RuntimeException", "NullPointerException", "IllegalStateException", "IllegalArgumentException",
  "IndexOutOfBoundsException", "ClassCastException", "ConcurrentModificationException", "SecurityException",
  "OutOfMemoryError", "StackOverflowError", "UnsatisfiedLinkError", "JavascriptException",
  "ApplicationNotResponding",
  "SIGABRT", "SIGBUS", "SIGFPE", "SIGILL", "SIGSEGV", "SIGTRAP",
] as const;
export type ErrorType = (typeof ERROR_TYPES)[number] | "an unlisted type";

/** A place in our own source, checked against the commit of the release. */
export interface Place {
  file: string;
  line: number;
  /** Null when the name is not declared in that file. */
  func: string | null;
}

export interface CrashReport {
  sentryId: string;
  type: ErrorType;
  version: string;
  build: number;
  commit: string;
  code: "from the APK" | "from an app update" | "of unknown origin";
  phones: "test" | "store";
  events: number;
  firstSeen: string;
  /** Innermost first. Empty for a crash outside our TypeScript. */
  places: Place[];
}

export type Parsed = { ok: true; report: CrashReport } | { ok: false; why: string };

type Json = Record<string, unknown>;
const object = (value: unknown): Json =>
  typeof value === "object" && value !== null && !Array.isArray(value) ? (value as Json) : {};
const list = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);
const text = (value: unknown): string => (typeof value === "string" ? value : "");

const RELEASE = /^com\.tokyovo\.wonderlab@(\d{1,3}\.\d{1,3}\.\d{1,3})\+(\d{1,6})$/;
const SOURCE = /^(?:app:\/\/)?\/*((?:apps\/mobile|apps\/api|packages\/shared)\/src\/[\w()[\]./-]{1,160}\.tsx?)$/;

const skip = (why: string): Parsed => ({ ok: false, why });

export function sentryIdOf(issue: unknown): string | null {
  const { id, project } = object(issue);
  return /^\d{1,20}$/.test(text(id)) && object(project).id === SENTRY_PROJECT_ID ? text(id) : null;
}

export function parseCrash(issue: unknown, event: unknown, repo: Repo): Parsed {
  const sentryId = sentryIdOf(issue);
  if (!sentryId) return skip("not an issue of this project");

  const tags = new Map(list(object(event).tags).map((tag) => [object(tag).key, text(object(tag).value)]));
  const release = RELEASE.exec(tags.get("release") ?? "");
  const commit = tags.get("commit") ?? "";
  const phones = tags.get("environment");
  if (!release) return skip("a test event or an unknown release");
  if (phones !== "test" && phones !== "store") return skip("an unknown environment");
  if (!/^[0-9a-f]{40}$/.test(commit) || !repo.isOnMain(commit)) return skip("its commit is not on main");
  const version = release[1]!;
  if (!repo.versionsUntil(commit).includes(version)) return skip("a version the app never had");

  const { count, firstSeen } = object(issue);
  const events = Number(/^\d{1,9}$/.exec(String(count))?.[0] ?? 0);
  const day = /^\d{4}-\d{2}-\d{2}(?=T)/.exec(text(firstSeen))?.[0] ?? "unknown";

  const exceptions = list(object(event).entries).map(object).find((entry) => entry.type === "exception");
  const thrown = object(list(object(exceptions?.data).values).at(-1));
  return {
    ok: true,
    report: {
      sentryId,
      type: ERROR_TYPES.find((type) => type === thrown.type) ?? "an unlisted type",
      version,
      build: Number(release[2]),
      commit,
      code: codeOf(tags.get("update") ?? ""),
      phones,
      events,
      firstSeen: day,
      places: list(object(thrown.stacktrace).frames)
        .reverse()
        .flatMap((frame) => placeOf(object(frame), commit, repo) ?? [])
        .slice(0, PLACES_KEPT),
    },
  };
}

function codeOf(update: string): CrashReport["code"] {
  if (update === "apk") return "from the APK";
  return /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(update) ? "from an app update" : "of unknown origin";
}

function placeOf(frame: Json, commit: string, repo: Repo): Place | null {
  const file = SOURCE.exec(text(frame.filename))?.[1];
  const line = frame.lineNo;
  if (!file || file.includes("..") || typeof line !== "number" || !Number.isInteger(line) || line < 1) return null;
  const source = repo.fileAt(commit, file);
  if (source === null || line > source.split("\n").length) return null;
  return { file, line, func: declaredName(text(frame.function), source) };
}

/** Hermes writes `Board.useMemo$argument_0`: the first part names our function. */
function declaredName(raw: string, source: string): string | null {
  const name = /^[A-Za-z_]\w{1,60}/.exec(raw)?.[0];
  return name && new RegExp(`\\b(?:function|const|let|class)\\s+${name}\\b`).test(source) ? name : null;
}

export const sentryLink = (report: CrashReport) => `${SENTRY_ISSUE_PAGE}/${report.sentryId}/`;
