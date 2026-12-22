import type { Localized } from "../domain.ts";

export type Text = Localized<string>;
export type Triple<T> = readonly [T, T, T];

// Every lab engine is pure: a config from content, an input the reader sets,
// and a reading the screen draws. inputs() lists every setting a reader can
// reach, so a test can prove each mission can be won.
export type Engine<Config, Input, Reading, Goal> = {
  readonly start: (config: Config) => Input;
  readonly inputs: (config: Config) => Iterable<Input>;
  readonly read: (config: Config, input: Input) => Reading;
  readonly met: (goal: Goal, reading: Reading) => boolean;
  // Content mistakes the types cannot catch. Empty when the config is sound.
  readonly issues: (config: Config, goals: readonly Goal[]) => readonly string[];
};

export function* range(min: number, max: number, step = 1): Generator<number> {
  const count = Math.floor((max - min) / step + 1e-9);
  for (let i = 0; i <= count; i++) yield Number((min + i * step).toFixed(6));
}
