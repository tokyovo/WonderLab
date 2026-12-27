import { useLocalSearchParams } from "expo-router";
import { Stack } from "expo-router/stack";
import { FlatList, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "../../app-provider.tsx";
import { UI, fill } from "../../copy.ts";
import { GRID_GAP } from "../../grid.ts";
import { Ideas } from "../../ideas.tsx";
import type { ReadyPath } from "../../paths.ts";
import { starsOf } from "../../progress.ts";
import { RADIUS, SPACE } from "../../theme.ts";
import { Emoji, Heading, Screen, Txt, styles } from "../../ui.tsx";
import { useGrid } from "../../use-grid.ts";
import { useOpened } from "../../use-opened.ts";
import { WonderCard } from "../../wonder-card.tsx";
import { READY_PATHS } from "../../wonders.ts";

export default function PathScreen() {
  const { locale, theme } = useApp();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { cell, columns } = useGrid(118, 2);
  const opened = useOpened();
  const path = READY_PATHS.find((item) => item.id === id);
  if (!path) {
    return (
      <Screen testID="screen-path-not-found" edges={["bottom"]}>
        <Txt>{UI[locale].notFound}</Txt>
        <Ideas />
      </Screen>
    );
  }
  return (
    <SafeAreaView edges={["bottom"]} style={{ flex: 1, backgroundColor: theme.palette.paper }}>
      <Stack.Screen options={{ title: "" }} />
      {/* A path has up to twelve pictures. The list draws the ones in sight first. */}
      <FlatList
        key={columns}
        testID="screen-path"
        data={opened ? path.wonders : []}
        keyExtractor={(wonder) => wonder.slug}
        numColumns={columns}
        {...(columns > 1 ? { columnWrapperStyle: { gap: GRID_GAP } } : {})}
        initialNumToRender={3}
        maxToRenderPerBatch={2}
        windowSize={5}
        contentContainerStyle={[styles.screen, { gap: GRID_GAP, paddingTop: 0 }]}
        ListHeaderComponent={<PathHeader path={path} />}
        renderItem={({ item }) => <WonderCard wonder={item} width={columns > 1 ? cell : undefined} />}
      />
    </SafeAreaView>
  );
}

function PathHeader({ path }: { path: ReadyPath }) {
  const { state, locale, theme } = useApp();
  const { palette, highContrast } = theme;
  const world = theme.world(path.color);
  const found = path.wonders.filter((wonder) => starsOf(state.progress, wonder.slug) > 0).length;
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: SPACE.lg, paddingBottom: SPACE.xs }}>
      <View style={{ width: 88, height: 88, borderRadius: 44, alignItems: "center", justifyContent: "center", backgroundColor: world.soft, borderWidth: highContrast ? 2 : 0, borderColor: palette.line }}>
        <Emoji size={48}>{path.icon}</Emoji>
      </View>
      <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: theme.size(180), gap: SPACE.xs }}>
        <Heading size="display">{path.name[locale]}</Heading>
        <View style={{ height: 10, borderRadius: RADIUS.pill, overflow: "hidden", backgroundColor: palette.well, borderWidth: highContrast ? 1 : 0, borderColor: palette.ink }}>
          <View style={{ height: 10, width: `${(found / path.wonders.length) * 100}%`, backgroundColor: world.deep }} />
        </View>
        <Txt tone="muted">
          {fill(UI[locale].pathProgress, { n: found, total: path.wonders.length })}
        </Txt>
      </View>
    </View>
  );
}
