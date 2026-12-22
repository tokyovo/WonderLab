import type { ReactElement } from "react";

// What a tune scene draws from. It never computes science: the engine did that.
export type SceneProps = {
  // Raw slider values, in the config's order.
  readonly values: readonly number[];
  // The same values as 0 to 1 of each slider's range.
  readonly fractions: readonly number[];
  // The result as 0 to 1, with the same room for each band.
  readonly level: number;
  readonly band: number;
  readonly bandCount: number;
  readonly mood: "low" | "good" | "high";
  readonly icon: string;
  readonly accent: string;
  readonly reducedMotion: boolean;
};
export type Scene = (props: SceneProps) => ReactElement;
