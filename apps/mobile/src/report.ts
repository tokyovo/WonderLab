import type { Locale } from "@wonderlab/shared";
import { UI, fill } from "./copy.ts";

// A link that opens the phone's mail app with a letter ready to finish. It
// carries the app version and the language, and nothing about a player.
export function reportMailUrl(to: string, locale: Locale, version: string): string {
  const t = UI[locale];
  // Mail links write a line break as CRLF.
  const body = fill(t.reportBody, { version }).replaceAll("\n", "\r\n");
  return `mailto:${to}?subject=${encodeURIComponent(t.reportSubject)}&body=${encodeURIComponent(body)}`;
}
