// Starts and stops Sentry, and the only file that knows about it. What a report
// may say is decided in crash-report.ts, and for crashes of the native parts in
// modules/crash-reports.
//
// Nothing of Sentry is loaded before the switch in Settings is known to be on
// and the first screen is there, so it cannot slow the start.
import { requireOptionalNativeModule } from "expo";
import * as Updates from "expo-updates";
import { API_BASE_URL, crashReportsTo } from "./config.ts";
import { CRASH_REPORTS_DEFAULT, cleanEnvelope, type Build } from "./crash-report.ts";

type CrashReportsModule = {
  // True only for an app signed with the key of our test APKs.
  readonly testBuild: boolean;
  // Watches the native parts, and gives what only the phone knows about this build.
  start(dsn: string, tags: Build["tags"]): Promise<Omit<Build, "tags">>;
  // Also throws away reports that were waiting for the internet.
  stop(): Promise<void>;
};

const phone = requireOptionalNativeModule<CrashReportsModule>("WonderLabCrashReports");
const dsn = phone && crashReportsTo(__DEV__, API_BASE_URL, process.env.EXPO_PUBLIC_E2E);

export const canReportCrashes = dsn !== null;

// What a grown-up chose in Settings, and the default until then. A phone that
// does not say it runs a test APK counts as one with the version of Google Play.
export function crashReportsOn(chosen: boolean | null): boolean {
  return chosen ?? CRASH_REPORTS_DEFAULT[phone?.testBuild === true ? "test" : "store"];
}

let wanted = false;
let running = false;
let work: Promise<void> = Promise.resolve();

async function start(): Promise<void> {
  if (!phone || !dsn) return;
  const tags = {
    runtime: Updates.runtimeVersion ?? "",
    update: Updates.isEmbeddedLaunch ? "apk" : (Updates.updateId ?? ""),
    commit: process.env.EXPO_PUBLIC_COMMIT ?? "",
  };
  const build: Build = { ...(await phone.start(dsn, tags)), tags };
  const Sentry = await import("@sentry/react-native");
  Sentry.init({
    dsn,
    release: build.release,
    dist: build.dist,
    environment: build.environment,
    // Our module has started the native side, with rules that cannot be set from here.
    autoInitializeNativeSdk: false,
    enableNativeNagger: false,
    sendDefaultPii: false,
    enableAutoSessionTracking: false,
    sendClientReports: false,
    maxBreadcrumbs: 0,
    // Sentry adds some thirty parts by itself, for taps, requests, the console and
    // more. These four catch errors and make their stack traces readable.
    defaultIntegrations: false,
    integrations: [
      // Errors come from crash-guard.ts, which decides what the player sees. This
      // one is for promises only.
      Sentry.reactNativeErrorHandlersIntegration({ onerror: false }),
      Sentry.dedupeIntegration(),
      Sentry.createReactNativeRewriteFrames(),
      Sentry.debugMetaIntegration(),
    ],
  });
  Sentry.getClient()?.on("beforeEnvelope", (envelope) => cleanEnvelope(envelope, build));
}

async function stop(): Promise<void> {
  const Sentry = await import("@sentry/react-native");
  await Sentry.close();
  await phone?.stop();
}

// One after the other, so quick taps on the switch end where it points. A report
// is never worth an error of its own.
function apply(): Promise<void> {
  work = work
    .then(async () => {
      const on = wanted;
      if (on === running) return;
      await (on ? start() : stop());
      running = on;
    })
    .catch(() => undefined);
  return work;
}

export function setCrashReports(on: boolean): void {
  if (!canReportCrashes || on === wanted) return;
  wanted = on;
  requestIdleCallback(() => void apply(), { timeout: 3000 });
}

// An error in the first moments, before Sentry is there, starts it at once.
export function reportProblem(error: unknown, isFatal: boolean): void {
  if (!wanted) return;
  void apply()
    .then(async () => {
      if (!running) return;
      const Sentry = await import("@sentry/react-native");
      Sentry.captureException(error, {
        captureContext: { level: isFatal ? "fatal" : "error" },
        // With its own type "onerror", Sentry would expect the app to close, and
        // keep the report on the phone until the next start.
        mechanism: { type: "crash_guard", handled: !isFatal },
      });
    })
    .catch(() => undefined);
}
