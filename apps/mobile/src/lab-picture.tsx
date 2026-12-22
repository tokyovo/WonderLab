import type { Wonder } from "@wonderlab/shared";
import { useState } from "react";
import { View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { LabView } from "./labs/index.tsx";
import { RADIUS } from "./theme.ts";
import { Txt } from "./ui.tsx";

// Labs are drawn for a phone this wide, then shrunk, so their words fit too.
const LAB_WIDTH = 360;
const nothing = () => undefined;

// A look at a real lab: its scene in today's language, without the controls,
// which the frame cuts off. It cannot be touched and is not read aloud.
export function LabPicture({ wonder }: { wonder: Wonder }) {
  const { locale, theme } = useApp();
  const [width, setWidth] = useState(0);
  return (
    <View testID={`lab-picture-${wonder.slug}`} style={{ width: "48%", gap: 6 }}>
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        aria-hidden
        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
        style={{ pointerEvents: "none", aspectRatio: 1.25, borderRadius: RADIUS.md, overflow: "hidden", borderWidth: theme.highContrast ? 2 : 0, borderColor: theme.palette.ink }}
      >
        {width > 0 ? (
          <View style={{ width: LAB_WIDTH, transformOrigin: "top left", transform: [{ scale: width / LAB_WIDTH }] }}>
            <LabView lab={wonder.lab} locale={locale} accent={theme.world(wonder.color).deep} onMission={nothing} />
          </View>
        ) : null}
      </View>
      <Txt size={14} bold style={{ textAlign: "center" }}>
        {wonder.title[locale]}
      </Txt>
    </View>
  );
}
