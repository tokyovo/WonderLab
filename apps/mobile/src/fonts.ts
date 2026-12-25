import { loadAsync } from "expo-font";
import baloo2Bold from "../assets/fonts/Baloo2-Bold.ttf";
import baloo2ExtraBold from "../assets/fonts/Baloo2-ExtraBold.ttf";
import nunitoBold from "../assets/fonts/Nunito-Bold.ttf";
import nunitoMedium from "../assets/fonts/Nunito-Medium.ttf";
import type { FontFamily } from "./theme.ts";

const FILES: Record<FontFamily, number> = {
  "Baloo2-Bold": baloo2Bold,
  "Baloo2-ExtraBold": baloo2ExtraBold,
  "Nunito-Bold": nunitoBold,
  "Nunito-Medium": nunitoMedium,
};

// The files are in the app. False if the phone cannot use them: the app then
// opens with the phone's own font.
export const loadFonts = (): Promise<boolean> =>
  loadAsync(FILES).then(
    () => true,
    () => false,
  );
