import { describe, expect, it } from "vitest";
import { DEFAULT_API_BASE_URL, crashReportsTo } from "./config.ts";
import { CRASH_REPORTS_DEFAULT, cleanEnvelope, safeEvent, safeMessage, type Build } from "./crash-report.ts";

const BUILD: Build = {
  release: "com.tokyovo.wonderlab@1.0.0+6",
  dist: "6",
  environment: "test",
  os: "14",
  tags: { runtime: "e1f51c0a8c1fe514", update: "apk", commit: "5c682ffa" },
};
const ID = "20e1f328e66d41e7b93b5ab71982c6c1";

// Everything a report could carry about a child, in every place we know of and
// in some that a later version of Sentry could add.
const EVENT = {
  event_id: ID,
  timestamp: 1798326385.862,
  level: "fatal",
  release: "Bé An",
  environment: "Bé An",
  message: "Bé An",
  transaction: "Bé An",
  server_name: "Bé An",
  logger: "Bé An",
  fingerprint: ["Bé An"],
  user: { id: "Bé An", ip_address: "192.0.2.7", geo: { city: "Bé An" } },
  request: { url: "Bé An" },
  tags: { search: "Bé An", commit: "Bé An" },
  extra: { answers: "Bé An" },
  breadcrumbs: [{ message: "Bé An" }],
  modules: { a: "Bé An" },
  contexts: { os: { name: "Bé An", kernel_version: "Bé An" }, device: { name: "Bé An" }, react: { componentStack: "Bé An" } },
  sdk: { name: "Bé An", version: "8.41.0", packages: [{ name: "Bé An" }] },
  debug_meta: { images: [{ type: "sourcemap", code_file: "/data/Bé An", debug_id: ID, extra: "Bé An" }, { type: "Bé An", debug_id: ID }] },
  exception: {
    values: [
      {
        type: "Bé An",
        value: "Bé An is not a word",
        module: "Bé An",
        mechanism: { type: "Bé An", handled: false, data: { a: "Bé An" } },
        stacktrace: { frames: [{ function: "Bé An", filename: "/data/Bé An", abs_path: "Bé An", vars: { name: "Bé An" }, context_line: "Bé An", lineno: 1, colno: 1594815, in_app: true }] },
      },
      { type: "TypeError", value: "Cannot read property 'Bé An' of undefined", stacktrace: { frames: [{ function: "useApp", lineno: 1, colno: 7 }] } },
    ],
  },
  tomorrow: "Bé An",
};

describe("a crash report", () => {
  it("has only the fields we named", () => {
    const frame = { filename: "app:///index.android.bundle", lineno: 1, in_app: true };
    expect(safeEvent(EVENT, BUILD)).toEqual({
      event_id: ID,
      timestamp: 1798326385.862,
      platform: "javascript",
      level: "fatal",
      ...{ release: BUILD.release, dist: "6", environment: "test", tags: BUILD.tags },
      contexts: { os: { name: "Android", version: "14" } },
      exception: {
        values: [
          { type: "Error", stacktrace: { frames: [{ ...frame, function: "?", colno: 1594815 }] }, mechanism: { type: "generic", handled: false } },
          { type: "TypeError", value: "Cannot read property … of undefined", stacktrace: { frames: [{ ...frame, function: "useApp", colno: 7 }] }, mechanism: { type: "generic", handled: true } },
        ],
      },
      debug_meta: { images: [{ type: "sourcemap", code_file: "app:///index.android.bundle", debug_id: ID }] },
      user: { geo: {} },
      sdk: { name: "sentry.javascript.react-native", version: "8.41.0", settings: { infer_ip: "never" } },
    });
    expect(JSON.stringify(safeEvent(EVENT, BUILD))).not.toContain("An\"");
  });

  it("has an empty place, or Sentry stores the city it came from", () => {
    expect(safeEvent({}, BUILD).user).toEqual({ geo: {} });
  });

  it("survives anything", () => {
    for (const event of [null, "Bé An", [], { exception: { values: "Bé An" } }, { exception: { values: [null] } }]) {
      expect(JSON.stringify(safeEvent(event, BUILD))).not.toContain("Bé");
    }
  });

  it("keeps only messages of the engine, without what they quote", () => {
    expect(safeMessage("Cannot read property 'Bé An' of null")).toBe("Cannot read property … of null");
    expect(safeMessage("Property 'x' doesn't exist")).toBe("Property … doesn't exist");
    expect(safeMessage("undefined is not a function")).toBe("undefined is not a function");
    expect(safeMessage("undefined is not a function, says Bé An")).toBeUndefined();
    expect(safeMessage('JSON Parse error: Unexpected token: "Bé An"')).toBeUndefined();
    expect(safeMessage({ toString: () => "undefined is not a function" })).toBeUndefined();
  });
});

describe("what Sentry sends", () => {
  it("is events and nothing else", () => {
    const envelope = [
      { event_id: ID, sent_at: "2026-12-26T23:06:25.864Z", trace: { user_id: "Bé An" }, dsn: "Bé An" },
      [
        [{ type: "event", extra: "Bé An" }, EVENT],
        [{ type: "attachment", filename: "Bé An" }, "Bé An"],
        [{ type: "session" }, { did: "Bé An" }],
        [{ type: "log" }, "Bé An"],
      ],
    ];
    cleanEnvelope(envelope, BUILD);
    expect(envelope).toEqual([{ event_id: ID, sent_at: "2026-12-26T23:06:25.864Z" }, [[{ type: "event" }, safeEvent(EVENT, BUILD)]]]);
  });
});

describe("whether reports are sent", () => {
  it("starts on in our test APKs and off in the version from Google Play", () => {
    expect(CRASH_REPORTS_DEFAULT).toEqual({ test: true, store: false });
  });

  it("is never for a dev server, the end-to-end tests or a server on this computer", () => {
    expect(crashReportsTo(false, DEFAULT_API_BASE_URL, undefined)).toMatch(/^https:\/\/[0-9a-f]{32}@[\w.]+\.ingest\.de\.sentry\.io\/\d+$/);
    expect(crashReportsTo(true, DEFAULT_API_BASE_URL, undefined)).toBeNull();
    expect(crashReportsTo(false, DEFAULT_API_BASE_URL, "1")).toBeNull();
    expect(crashReportsTo(false, "http://10.0.2.2:8787/api", undefined)).toBeNull();
  });
});
