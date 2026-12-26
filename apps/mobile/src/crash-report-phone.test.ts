import { beforeEach, describe, expect, it, vi } from "vitest";

const phone = vi.hoisted(() => ({ module: null as null | { testBuild?: unknown; start: () => Promise<never>; stop: () => Promise<void> } }));
vi.mock("expo", () => ({ requireOptionalNativeModule: () => phone.module }));
vi.mock("expo-updates", () => ({ runtimeVersion: "e1f51c0a8c1fe514", isEmbeddedLaunch: true, updateId: null }));

const start = vi.fn(() => Promise.reject(new Error("not in a test")));
const before = vi.fn();
let handler: (error: unknown, isFatal?: boolean) => void;

async function load(module: { testBuild?: unknown } | null, dev = false) {
  phone.module = module && { ...module, start, stop: async () => undefined };
  vi.resetModules();
  vi.stubGlobal("__DEV__", dev);
  return import("./crash-report-phone.ts");
}

beforeEach(() => {
  vi.clearAllMocks();
  handler = before;
  vi.stubGlobal("ErrorUtils", { getGlobalHandler: () => handler, setGlobalHandler: (next: typeof handler) => (handler = next) });
  vi.stubGlobal("requestIdleCallback", (run: () => void) => run());
});

describe("crash reports", () => {
  it.each([
    ["a test APK", { testBuild: true }, true],
    ["the version from Google Play", { testBuild: false }, false],
    ["a phone that does not say", {}, false],
    ["a phone that says something odd", { testBuild: "true" }, false],
    ["no native part", null, false],
  ])("on %s start as they should, and a choice always wins", async (_name, module, atFirst) => {
    const { crashReportsOn } = await load(module);
    expect(crashReportsOn(null)).toBe(atFirst);
    expect(crashReportsOn(true)).toBe(true);
    expect(crashReportsOn(false)).toBe(false);
  });

  it("start nothing on a dev server or without the native part", async () => {
    for (const [module, dev] of [[{ testBuild: true }, true], [null, false]] as const) {
      const { canReportCrashes, setCrashReports } = await load(module, dev);
      expect(canReportCrashes).toBe(false);
      setCrashReports(true);
      await Promise.resolve();
      expect(start).not.toHaveBeenCalled();
      expect(handler).toBe(before);
    }
  });

  it("start nothing while they are off, and errors go where they always went", async () => {
    const { setCrashReports } = await load({ testBuild: false });
    setCrashReports(false);
    handler("an error", true);
    expect(before).toHaveBeenCalledWith("an error", true);
    expect(start).not.toHaveBeenCalled();
  });

  it("never keep an error to themselves when Sentry cannot start", async () => {
    const { canReportCrashes, setCrashReports } = await load({ testBuild: true });
    expect(canReportCrashes).toBe(true);
    setCrashReports(true);
    handler("an early error", true);
    await vi.waitFor(() => expect(before).toHaveBeenCalledWith("an early error", true));
    expect(start).toHaveBeenCalledWith(expect.stringContaining("ingest.de.sentry.io"), { runtime: "e1f51c0a8c1fe514", update: "apk", commit: "" });
  });
});
