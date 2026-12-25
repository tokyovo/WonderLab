export const DEFAULT_API_BASE_URL = "https://wonderlab.mr-nhatvo.workers.dev/api";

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
