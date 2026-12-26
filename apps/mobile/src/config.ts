export const DEFAULT_API_BASE_URL = "https://wonderlab.tokyovo.workers.dev/api";

// EXPO_PUBLIC_* values are inlined at bundle time, so a typo only shows up on
// device. Anything that is not an http(s) URL falls back to the live API.
export function resolveApiBaseUrl(raw: string | undefined): string {
  const value = raw?.trim() ?? "";
  const base = /^https?:\/\/\S+$/.test(value) ? value : DEFAULT_API_BASE_URL;
  return base.replace(/\/+$/, "");
}

export const API_BASE_URL = resolveApiBaseUrl(process.env.EXPO_PUBLIC_API_BASE_URL);

// The Worker that serves the API at /api serves the policy at /privacy.
export function privacyPolicyUrl(apiBaseUrl: string): string {
  return `${apiBaseUrl.replace(/\/api$/, "")}/privacy`;
}

export const PRIVACY_POLICY_URL = privacyPolicyUrl(API_BASE_URL);

// One bare address. It goes into a mailto link, so anything that could add
// another recipient or a header is refused.
export function parseReportEmail(raw: string | undefined): string | null {
  const value = raw?.trim() ?? "";
  return /^[\w.+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(value) ? value : null;
}

// Null hides the "Report a mistake" button.
export const REPORT_EMAIL = parseReportEmail(process.env.EXPO_PUBLIC_REPORT_EMAIL);

// Where crash reports go. It names our project at Sentry, in the EU, and lets no
// one read it, so it may be public.
const CRASH_REPORTS_TO = "https://49eb68226d0327c4a0546170e3b5a2bd@o4512670381375488.ingest.de.sentry.io/4512670389764176";

// Null for a dev server, for a build that asks a server on this computer, and for
// the build of the end-to-end tests, which sets EXPO_PUBLIC_E2E. Those report nothing.
export function crashReportsTo(dev: boolean, apiBaseUrl: string, e2e: string | undefined): string | null {
  return dev || e2e || !apiBaseUrl.startsWith("https://") ? null : CRASH_REPORTS_TO;
}
