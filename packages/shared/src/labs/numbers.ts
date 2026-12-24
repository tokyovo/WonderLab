import type { Locale } from "../domain.ts";

// Numbers as each language writes them, for the labs and their hints.
export const formatNumber = (value: number, locale: Locale, digits = 0) => {
  const [whole = "", part] = Math.abs(value).toFixed(digits).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+$)/g, locale === "vi" ? "." : ",");
  const sign = value < 0 && Number(value.toFixed(digits)) !== 0 ? "−" : "";
  return sign + grouped + (part ? (locale === "vi" ? "," : ".") + part : "");
};
// As many digits as the step needs, without a trailing ",0".
export const formatStep = (value: number, step: number, locale: Locale) =>
  formatNumber(value, locale, Number.isInteger(value) ? 0 : Math.min(3, String(step).split(".")[1]?.length ?? 0));
// The no-break space keeps a number and its unit on one line.
export const withUnit = (value: string, unit: string) => (unit === "" ? value : /^[%°/×]/.test(unit) ? value + unit : `${value}\u00A0${unit}`);
