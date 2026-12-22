import type { Locale, MixConfig, ScaleConfig } from "@wonderlab/shared";

// Words and numbers only, so tests can load this without React Native.
export const say = (locale: Locale, en: string, vi: string) => (locale === "vi" ? vi : en);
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
// The `count` longest texts, longest first.
export const longest = (texts: readonly string[], count: number) => [...new Set(texts)].sort((a, b) => b.length - a.length).slice(0, count);
// The longest text a slider can show, so its label can keep room for it.
export const widest = (min: number, max: number, step: number, show: (value: number) => string) =>
  longest([min, max, min + step, max - step].map(show), 1)[0] ?? "";

type Unit = readonly [from: number, divide: number, en: string, vi: string];
const YEAR = 31_557_600;
const YEARS: readonly Unit[] = [
  [1e9, 1e9, "billion years", "tỉ năm"], [1e6, 1e6, "million years", "triệu năm"], [1, 1, "years", "năm"],
  [30 / 365.25, 1 / 12, "months", "tháng"],
];
const SHORT: readonly Unit[] = [
  [86_400, 86_400, "days", "ngày"], [3600, 3600, "hours", "giờ"], [60, 60, "minutes", "phút"], [1, 1, "seconds", "giây"],
  [1e-3, 1e-3, "ms", "ms"], [1e-6, 1e-6, "µs", "µs"], [0, 1e-9, "ns", "ns"],
];
const convert = (units: readonly Unit[], by: number) => units.map(([from, divide, en, vi]): Unit => [from * by, divide * by, en, vi]);
const UNITS: Record<ScaleConfig["measure"], readonly Unit[]> = {
  metres: [
    [9.46e24, 9.46e24, "billion light-years", "tỉ năm ánh sáng"], [9.46e21, 9.46e21, "million light-years", "triệu năm ánh sáng"],
    [9e15, 9.46e15, "light-years", "năm ánh sáng"], [1e12, 1e12, "billion km", "tỉ km"], [1e9, 1e9, "million km", "triệu km"],
    [1e3, 1e3, "km", "km"], [1, 1, "m", "m"], [1e-2, 1e-2, "cm", "cm"], [1e-3, 1e-3, "mm", "mm"], [1e-6, 1e-6, "µm", "µm"], [1e-10, 1e-9, "nm", "nm"], [1e-12, 1e-12, "pm", "pm"], [0, 1e-15, "fm", "fm"],
  ],
  years: [...YEARS, ...convert(SHORT, 1 / YEAR)],
  seconds: [...convert(YEARS, YEAR), ...SHORT],
};

// 10 to `power`, in units a child can picture, to about two figures.
export function describePower(measure: ScaleConfig["measure"], power: number, locale: Locale): string {
  const value = 10 ** power * (1 + 1e-9);
  const units = UNITS[measure];
  const [, divide, en, vi] = units.find(([from]) => value >= from) ?? (units[units.length - 1] as Unit);
  const amount = value / divide;
  const size = Math.floor(Math.log10(amount));
  const rounded = size >= 2 ? Math.round(amount / 10 ** (size - 1)) * 10 ** (size - 1) : Number(amount.toPrecision(2));
  const one = rounded === 1 ? en.replace(/s$/, (s) => (en.length > 2 ? "" : s)) : en;
  return `${formatNumber(rounded, locale, rounded >= 10 || Number.isInteger(rounded) ? 0 : rounded < 0.1 ? 2 : 1)}\u00A0${say(locale, one, vi)}`;
}

// How near a mix with no result is to the closest one that has a result.
export function mixHint(config: MixConfig, added: readonly number[], locale: Locale): string {
  const [best] = config.results
    .map(({ needs }) => ({ needs: needs.length, right: needs.filter((n) => added.includes(n)).length }))
    .filter(({ right }) => right > 0)
    .map(({ needs, right }) => ({ needs, right, extra: added.length - right, far: needs + added.length - 2 * right }))
    .sort((a, b) => a.far - b.far || b.right - a.right);
  if (!best) return "";
  const { needs, right, extra } = best;
  if (extra === 0) return say(locale, `Getting closer: ${right} of ${needs} right!`, `Gần đúng rồi: đúng ${right} trên ${needs}!`);
  if (right === needs) return extra === 1 ? say(locale, "So close! Take 1 out.", "Sắp được rồi! Bỏ bớt 1 thứ nhé.") : say(locale, `Too many things: take ${extra} out.`, `Nhiều thứ quá: bỏ bớt ${extra} thứ nhé.`);
  return say(locale, `${right} of ${needs} right, but ${extra} ${extra === 1 ? "does" : "do"} not belong.`, `Đúng ${right} trên ${needs}, nhưng có ${extra} thứ không hợp.`);
}
