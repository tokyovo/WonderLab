// A wonder's own picture in a round frame. Won, it is the badge. Not won yet, it
// is faded, so a child sees what there is to find.
import { getTopicBySlug } from "@wonderlab/shared";
import { View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { Art } from "./ui.tsx";

export function Medal({ slug, size, won = true, drawn = true, edge }: {
  slug: string;
  size: number;
  won?: boolean;
  // False leaves the frame empty while a screen opens.
  drawn?: boolean;
  // Where it is not a badge, the ring takes this color instead of gold.
  edge?: string;
}) {
  const { palette, highContrast } = useApp().theme;
  const svg = getTopicBySlug(slug)?.illustrationSvg;
  const ring = Math.max(4, Math.round(size / 20));
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      aria-hidden
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: won || !highContrast ? ring : 2,
        borderColor: highContrast ? palette.ink : edge ? edge : won ? palette.sun : palette.line,
        backgroundColor: palette.well,
        overflow: "hidden",
      }}
    >
      {svg && drawn ? <Art svg={svg} /> : null}
      {/* Android cannot draw an SVG in grey, so paper lies over the picture. */}
      {won ? null : <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: palette.paper, opacity: 0.62 }} />}
    </View>
  );
}
