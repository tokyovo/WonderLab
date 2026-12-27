import { beforeEach, describe, expect, it, vi } from "vitest";

const phone = vi.hoisted(() => ({ module: null as null | { testBuild?: unknown; start: () => Promise<object>; stop: () => Promise<void> } }));
vi.mock("expo", () => ({ requireOptionalNativeModule: () => phone.module }));
vi.mock("expo-updates", () => ({ runtimeVersion: "e1f51c0a8c1fe514", isEmbeddedLaunch: true, updateId: null }));

const sentry = vi.hoisted(() => ({
  init: vi.fn(),
  getClient: () => undefined,
  captureException: vi.fn(),
  reactNativeErrorHandlersIntegration: vi.fn(),
  dedupeIntegration: vi.fn(),
  createReactNativeRewriteFrames: vi.fn(),
  debugMetaIntegration: vi.fn(),
}));
vi.mock("@sentry/react-native", () => sentry);

const start = vi.fn(async (): Promise<object> => ({ release: "com.tokyovo.wonderlab@1.0.0+6", dist: "6", environment: "test", os: "14" }));
const error = new TypeError("undefined is not a function");

async function load(module: { testBuild?: unknown } | null, dev = false) {
  phone.module = module && { ...module, start, stop: async () => undefined };
  vi.resetModules();
  vi.stubGlobal("__DEV__", dev);
  return import("./crash-report-phone.ts");
}

beforeEach(() => {
  vi.clearAllMocks();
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
      const { canReportCrashes, setCrashReports, reportProblem } = await load(module, dev);
      expect(canReportCrashes).toBe(false);
      setCrashReports(true);
      reportProblem(error, true);
      await new Promise((done) => setTimeout(done));
      expect(start).not.toHaveBeenCalled();
      expect(sentry.captureException).not.toHaveBeenCalled();
    }
  });

  it("send nothing while they are off", async () => {
    const { setCrashReports, reportProblem } = await load({ testBuild: false });
    setCrashReports(false);
    reportProblem(error, true);
    await new Promise((done) => setTimeout(done));
    expect(start).not.toHaveBeenCalled();
    expect(sentry.captureException).not.toHaveBeenCalled();
  });

  it("start Sentry for an early error, and send it at once rather than at the next start", async () => {
    const { setCrashReports, reportProblem } = await load({ testBuild: true });
    vi.stubGlobal("requestIdleCallback", () => undefined);
    setCrashReports(true);
    reportProblem(error, true);
    await vi.waitFor(() => expect(sentry.captureException).toHaveBeenCalledOnce());
    expect(start).toHaveBeenCalledWith(expect.stringContaining("ingest.de.sentry.io"), { runtime: "e1f51c0a8c1fe514", update: "apk", commit: "" });
    const [sent, { captureContext, mechanism }] = sentry.captureException.mock.calls[0]!;
    expect(sent).toBe(error);
    expect(captureContext.level).toBe("fatal");
    expect(mechanism.handled).toBe(false);
    // Sentry keeps a report with this type on the phone until the next start.
    expect(mechanism.type).not.toBe("onerror");
  });

  it("cause no error of their own when Sentry cannot start", async () => {
    start.mockRejectedValueOnce(new Error("no Sentry")).mockRejectedValueOnce(new Error("no Sentry"));
    const { setCrashReports, reportProblem } = await load({ testBuild: true });
    setCrashReports(true);
    reportProblem(error, true);
    await vi.waitFor(() => expect(start).toHaveBeenCalledTimes(2));
    await new Promise((done) => setTimeout(done));
    expect(sentry.captureException).not.toHaveBeenCalled();
  });
});
