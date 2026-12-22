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

// Matches "scheme" in app.json. Built by hand so a development build never
// shares an exp:// link that only works on this machine.
export function topicDeepLink(slug: string): string {
  return `wonderlab://topic/${slug}`;
}
