// The privacy page says that we keep no log of requests, and wrangler.jsonc is
// what makes that true. Change one without the other and this fails.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import { PRIVACY_HTML } from "../src/privacy-page.ts";

type Switch = { enabled?: boolean };
type Settings = {
  observability?: Switch & { logs?: Switch; traces?: Switch; issues?: Switch };
  logpush?: boolean;
  tail_consumers?: unknown[];
  streaming_tail_consumers?: unknown[];
};
type Config = Settings & { previews?: Settings; env?: Record<string, Settings> };

// What would store requests. Only a written "false" counts as off, because
// Cloudflare turns logs on for a new Worker that says nothing.
function stored({ observability = {}, logpush, tail_consumers = [], streaming_tail_consumers = [] }: Settings): string[] {
  const { enabled, logs, traces, issues } = observability;
  return Object.entries({
    logs: (logs?.enabled ?? enabled) !== false,
    traces: traces?.enabled !== false,
    issues: issues?.enabled !== false,
    logpush: logpush === true,
    "tail workers": tail_consumers.length + streaming_tail_consumers.length > 0,
  }).flatMap(([name, on]) => (on ? [name] : []));
}

// Previews and environments take over what they don't set themselves.
const storedAnywhere = ({ env = {}, previews = {}, ...top }: Config): string[] => [
  ...new Set([top, previews, ...Object.values(env)].flatMap((own) => stored({ ...top, ...own }))),
];

const file = fileURLToPath(import.meta.resolve("../wrangler.jsonc"));
const { config, error } = ts.parseConfigFileTextToJson("wrangler.jsonc", readFileSync(file, "utf8")) as { config: Config; error?: unknown };

describe("logs of requests", () => {
  it("are off for as long as the privacy page says so, in both languages", () => {
    expect(error).toBeUndefined();
    const off = storedAnywhere(config).length === 0;
    expect({ en: PRIVACY_HTML.includes("We keep no log of these requests"), vi: PRIVACY_HTML.includes("Chúng tôi không lưu nhật ký các yêu cầu này") }).toEqual({ en: off, vi: off });
  });

  it("are noticed wherever they are turned on", () => {
    const off = { observability: { enabled: false, traces: { enabled: false }, issues: { enabled: false } } };
    expect(storedAnywhere(off)).toEqual([]);
    expect(storedAnywhere({})).toEqual(["logs", "traces", "issues"]);
    expect(storedAnywhere({ observability: { ...off.observability, logs: { enabled: true } } })).toEqual(["logs"]);
    expect(storedAnywhere({ ...off, logpush: true, tail_consumers: [{ service: "logger" }] })).toEqual(["logpush", "tail workers"]);
    expect(storedAnywhere({ ...off, env: { staging: {}, live: { observability: { ...off.observability, traces: { enabled: true } } } } })).toEqual(["traces"]);
  });
});
