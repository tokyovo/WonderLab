import { AccessibilityInfo, Platform, type View } from "react-native";
import type { ComponentRef } from "react";

// Moves a screen reader to something that just appeared. The page stays where it is.
export function focusOn(view: ComponentRef<typeof View>): void {
  if (Platform.OS === "web") (view as unknown as { focus(how: { preventScroll: boolean }): void }).focus({ preventScroll: true });
  else AccessibilityInfo.sendAccessibilityEvent(view, "focus");
}
