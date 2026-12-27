import { Pressable, View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { MIN_TOUCH, SPACE } from "./theme.ts";
import { Txt } from "./ui.tsx";

const TRACK = { width: 56, height: 32 };
const KNOB = 22;
const EDGE = 2;

// Something to turn on or off. The knob's side and the words both say which,
// so it does not depend on color.
export function SwitchRow({ testID, label, spoken, on, onChange }: {
  testID: string;
  // What it is now, such as "Sound is on".
  label: string;
  // What it switches, for screen readers, which add on or off themselves.
  spoken: string;
  on: boolean;
  onChange: () => void;
}) {
  const { palette } = useApp().theme;
  return (
    <Pressable
      testID={testID}
      accessibilityRole="switch"
      accessibilityLabel={spoken}
      accessibilityState={{ checked: on }}
      onPress={onChange}
      style={({ pressed }) => ({ minHeight: MIN_TOUCH, flexDirection: "row", alignItems: "center", gap: SPACE.md, opacity: pressed ? 0.7 : 1 })}
    >
      <Txt size="large" bold style={{ flex: 1 }}>
        {label}
      </Txt>
      <View
        style={{
          ...TRACK,
          borderRadius: TRACK.height / 2,
          borderWidth: EDGE,
          borderColor: on ? palette.brand : palette.muted,
          backgroundColor: on ? palette.brand : palette.card,
          justifyContent: "center",
          alignItems: on ? "flex-end" : "flex-start",
          // As far from the end as from the top and bottom.
          paddingHorizontal: (TRACK.height - KNOB) / 2 - EDGE,
        }}
      >
        <View style={{ width: KNOB, height: KNOB, borderRadius: KNOB / 2, backgroundColor: on ? palette.onBrand : palette.muted }} />
      </View>
    </Pressable>
  );
}
