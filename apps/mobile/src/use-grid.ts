import { useWindowDimensions } from "react-native";
import { useApp } from "./app-provider.tsx";
import { gridFor, type Grid } from "./grid.ts";
import { PAGE_WIDTH, SPACE } from "./theme.ts";

// The size of the words on the screen against the design's: the app's own text
// size times the phone's.
export function useTextScale(): number {
  const { theme } = useApp();
  const { fontScale } = useWindowDimensions();
  return (theme.size(100) / 100) * fontScale;
}

// The width between a page's margins.
export function usePageRoom(): number {
  const { width } = useWindowDimensions();
  return Math.min(width, PAGE_WIDTH) - SPACE.lg * 2;
}

// `least` is for the normal text size and grows with the words.
export function useGrid(least: number, most: number): Grid {
  return gridFor({ room: usePageRoom(), least: least * useTextScale(), most });
}
