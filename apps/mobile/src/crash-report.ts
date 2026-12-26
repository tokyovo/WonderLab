// What a report of an error or crash may say, and nothing else. This is an app
// for children, so a report is built up from the few fields named here rather
// than cleaned of the ones we thought of: whatever Sentry adds in a later
// version stays on the phone. Crashes of the native parts never pass through
// JavaScript, so modules/crash-reports has the same rules in CrashReport.kt.
import { asRecord } from "./json.ts";

// Whether reports are on for a family that never touched the switch in Settings.
// The phone tells the two apart by who signed the app: see CrashReports.kt.
export const CRASH_REPORTS_DEFAULT = { test: true, store: false } as const;

// What tells one build from another. The same on every phone that runs it.
export type Build = {
  // The app with its version and versionCode, such as com.tokyovo.wonderlab@1.0.0+5.
  readonly release: string;
  readonly dist: string;
  readonly environment: "test" | "store";
  // Android's version, such as 14.
  readonly os: string;
  readonly tags: {
    readonly runtime: string;
    // The update that is running, or "apk".
    readonly update: string;
    readonly commit: string;
  };
};

const BUNDLE = "app:///index.android.bundle";
const FRAMES = 60;
const CAUSES = 5;

type Fields = Record<string, unknown>;

const list = (value: unknown): Fields[] => (Array.isArray(value) ? value.map(asRecord) : []);
const count = (value: unknown): number | undefined => (Number.isInteger(value) ? (value as number) : undefined);
const id = (value: unknown): string | undefined => (typeof value === "string" && /^[0-9a-f-]{32,36}$/i.test(value) ? value : undefined);
// A name out of our source code. Text that someone typed or read has spaces,
// accents or other signs in it, and is no name.
const name = (value: unknown): string | undefined => (typeof value === "string" && /^[\w$.<>[\]?]{1,100}$/.test(value) ? value : undefined);

// A message can quote anything, a child's name too. So only these sentences of
// the JavaScript engine pass, with what they quote left out. The stack trace
// still shows which line it was.
const QUOTED = /'[^']*'|"[^"]*"/g;
const SENTENCES = new Set([
  "Cannot read property … of undefined",
  "Cannot read property … of null",
  "Cannot set property … of undefined",
  "Cannot set property … of null",
  "Cannot convert undefined value to object",
  "Cannot convert null value to object",
  "Property … doesn't exist",
  "undefined is not a function",
  "null is not a function",
  "Object is not a function",
  "Object is not a constructor",
  "Invalid array length",
  "Network request failed",
  "Invalid time value",
  "Maximum call stack size exceeded",
  "Maximum call stack size exceeded (native stack depth)",
  "Rendered more hooks than during the previous render.",
  "Rendered fewer hooks than expected. This may be caused by an accidental early return statement.",
  "Text strings must be rendered within a <Text> component.",
]);

export function safeMessage(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const sentence = value.replace(QUOTED, "…");
  return SENTENCES.has(sentence) ? sentence : undefined;
}

const safeFrame = ({ function: where, lineno, colno, in_app }: Fields) => ({
  // Everything of ours is in one file, so its name says nothing that could be private.
  filename: BUNDLE,
  function: name(where) ?? "?",
  lineno: count(lineno),
  colno: count(colno),
  in_app: in_app !== false,
});

function safeException({ type, value, stacktrace, mechanism }: Fields) {
  const how = asRecord(mechanism);
  return {
    type: name(type) ?? "Error",
    value: safeMessage(value),
    stacktrace: { frames: list(asRecord(stacktrace).frames).slice(-FRAMES).map(safeFrame) },
    mechanism: { type: name(how.type) ?? "generic", handled: how.handled !== false },
  };
}

export function safeEvent(event: unknown, { release, dist, environment, os, tags }: Build) {
  const { event_id, timestamp, level, exception, debug_meta, sdk } = asRecord(event);
  const { version } = asRecord(sdk);
  return {
    event_id: id(event_id),
    timestamp: typeof timestamp === "number" ? timestamp : undefined,
    platform: "javascript",
    level: level === "fatal" ? "fatal" : "error",
    release,
    dist,
    environment,
    tags,
    contexts: { os: { name: "Android", version: os } },
    exception: { values: list(asRecord(exception).values).slice(-CAUSES).map(safeException) },
    // Which source map belongs to this bundle.
    debug_meta: {
      images: list(asRecord(debug_meta).images).flatMap(({ type, debug_id }) =>
        type === "sourcemap" && id(debug_id) ? [{ type, code_file: BUNDLE, debug_id }] : [],
      ),
    },
    // Sentry looks up the city that a report came from, also when told not to keep
    // the internet address. It does not when the report has a place, even an empty one.
    user: { geo: {} },
    sdk: {
      name: "sentry.javascript.react-native",
      version: typeof version === "string" && /^[\d.]{1,20}$/.test(version) ? version : undefined,
      settings: { infer_ip: "never" },
    },
  };
}

// Everything Sentry sends from JavaScript is an envelope: a header, and items
// such as events, sessions, logs or attachments. Only events pass. This is the
// last step before sending, so it also catches the reports that Sentry makes
// about its own errors, which skip its beforeSend.
export function cleanEnvelope(envelope: unknown, build: Build): void {
  if (!Array.isArray(envelope)) return;
  const { event_id, sent_at } = asRecord(envelope[0]);
  const items = (Array.isArray(envelope[1]) ? envelope[1] : []) as unknown[];
  const events = items.flatMap((item) => (Array.isArray(item) && asRecord(item[0]).type === "event" ? [[{ type: "event" }, safeEvent(item[1], build)]] : []));
  envelope.splice(0, envelope.length, { event_id: id(event_id), sent_at }, events);
}
