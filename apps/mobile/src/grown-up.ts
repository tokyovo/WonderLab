// The small sum that stands between children and settings, purchases and web
// links. It slows a child down. It is not a password.
export type GrownUpSum = { readonly a: number; readonly b: number };

const between = (min: number, max: number, random: () => number) => min + Math.min(max - min, Math.floor(random() * (max - min + 1)));

export function makeSum(random: () => number): GrownUpSum {
  return { a: between(6, 9, random), b: between(12, 19, random) };
}

export function isSumRight(sum: GrownUpSum, typed: string): boolean {
  return /^\d+$/.test(typed.trim()) && Number(typed.trim()) === sum.a * sum.b;
}
