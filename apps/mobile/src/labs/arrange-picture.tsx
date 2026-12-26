// An arrange lab as a still picture. In order: the newest step large, above the
// steps so far. In bins: the baskets and what lies in them.
import type { ArrangeConfig, ArrangeInput, Locale } from "@wonderlab/shared";
import { Text, View } from "react-native";
import { useApp } from "../app-provider.tsx";
import { Emoji } from "../ui.tsx";
import { BINS } from "./bins.ts";
import { INK, lettering } from "./kit.tsx";

type Props<Mode> = { config: Extract<ArrangeConfig, { mode: Mode }>; slots: ArrangeInput["slots"]; locale: Locale };

export function ArrangePicture({ config, slots, locale }: { config: ArrangeConfig; slots: ArrangeInput["slots"]; locale: Locale }) {
  return config.mode === "order" ? <Steps config={config} slots={slots} locale={locale} /> : <Baskets config={config} slots={slots} locale={locale} />;
}

function Steps({ config, slots, locale }: Props<"order">) {
  const { theme } = useApp();
  const edge = theme.highContrast ? "#000" : "#1D2F57";
  const placed = slots.flatMap((item, spot) => (item === null ? [] : [spot]));
  const newest = placed[placed.length - 1];
  const thing = newest === undefined ? undefined : config.items[slots[newest] ?? -1];
  return (
    <View style={{ flex: 1, backgroundColor: theme.highContrast ? "#fff" : "#CFEAF5", padding: 8, gap: 6 }}>
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 2 }}>
        <Emoji size={theme.size(10) > 13 ? 52 : 74}>{thing?.icon ?? ""}</Emoji>
        <Text allowFontScaling={false} style={{ ...lettering(theme, "strong", Math.min(20, theme.size(15))), color: INK, textAlign: "center" }}>{thing?.name[locale]}</Text>
      </View>
      <View style={{ flexDirection: "row", gap: 4 }}>
        {slots.map((item, spot) => (
          <View key={spot} style={{ flex: 1, height: 38, borderRadius: 11, alignItems: "center", justifyContent: "center", borderWidth: spot === newest ? 3 : 1.5, borderStyle: item === null ? "dashed" : "solid", borderColor: edge, backgroundColor: item === null ? "transparent" : spot === newest ? "#FFF3BF" : "#fff" }}>
            {item === null ? <Text allowFontScaling={false} style={{ ...lettering(theme, "strong", 15), color: edge }}>{spot + 1}</Text> : <Emoji size={20}>{config.items[item]?.icon ?? ""}</Emoji>}
          </View>
        ))}
      </View>
    </View>
  );
}

function Baskets({ config, slots, locale }: Props<"bins">) {
  const { theme } = useApp();
  const few = slots.filter((slot) => slot !== null).length <= config.bins.length;
  return (
    <View style={{ flex: 1, flexDirection: "row", backgroundColor: theme.highContrast ? "#fff" : "#E8DDF5", padding: 8, gap: 6 }}>
      {config.bins.map((name, bin) => {
        const look = BINS[bin % BINS.length] ?? BINS[0];
        return (
          <View key={bin} style={{ flex: 1, borderRadius: 14, borderWidth: 3, borderColor: theme.highContrast ? "#000" : look.edge, backgroundColor: look.fill, overflow: "hidden" }}>
            <Text allowFontScaling={false} style={{ ...lettering(theme, "strong", Math.min(15, theme.size(12))), color: theme.highContrast ? "#000" : "#fff", backgroundColor: theme.highContrast ? "#fff" : look.edge, textAlign: "center", paddingHorizontal: 3, paddingVertical: 3 }}>{name[locale]}</Text>
            <View style={{ flex: 1, flexDirection: "row", flexWrap: "wrap", alignContent: "center", alignItems: "center", justifyContent: "center", gap: 4 }}>
              {config.items.map((item, i) => (slots[i] === bin ? <Emoji key={i} size={few ? 40 : 28}>{item.icon}</Emoji> : null))}
            </View>
          </View>
        );
      })}
    </View>
  );
}
