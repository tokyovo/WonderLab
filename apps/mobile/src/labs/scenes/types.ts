import type { ReactElement } from "react";
import type { Animated } from "react-native";

// What a finger is doing in the picture right now.
export type Touching = {
  // The zone under the finger, by its id in grips.tsx.
  readonly held: string | null;
  // How far the finger pulls something loose, in scene units. It springs back to 0.
  readonly tug: { readonly x: Animated.Value; readonly y: Animated.Value };
  // The gecko's feet, those on the wall first.
  readonly order: readonly number[];
};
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
  readonly touching: Touching;
};
export type Scene = (props: SceneProps) => ReactElement;
