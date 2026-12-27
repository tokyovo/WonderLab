// What an article, a Discovery and a locked wonder share: the picture on top,
// the name and a line under it, and a way back.
import { useRef, useState, type ComponentProps, type ComponentRef, type ReactNode, type Ref } from "react";
import { View, useWindowDimensions, type ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "./app-provider.tsx";
import { BackButton } from "./back-button.tsx";
import { UI } from "./copy.ts";
import { headingFor } from "./grid.ts";
import { SectionTabs } from "./page-parts.tsx";
import { PictureScreen } from "./picture.tsx";
import { MIN_TOUCH, PAGE_WIDTH, SPACE } from "./theme.ts";
import { Heading, Screen, Txt } from "./ui.tsx";
import { usePageRoom, useTextScale } from "./use-grid.ts";

// One story from top to bottom, so its parts sit closer than on other screens.
const GAP = SPACE.lg;

// Lower than this is half a phone, or a phone on its side.
const SHORT = 480;

// Long words take room from the picture and from their own size, so the story
// still starts on the first screen of a small phone.
function fit(title: string, dek: string): { heading: "title" | "display"; picture: "low" | "slim" } {
  return {
    heading: title.length <= 32 ? "display" : "title",
    picture: title.length * 1.7 + dek.length > 190 ? "slim" : "low",
  };
}

export function ReadingScreen({ testID, headerID, art, title, dek, credit, controls, notice, dock, children, ...screen }: {
  testID: string;
  headerID: string;
  title: string;
  dek: string;
  // Who made the picture.
  credit?: string;
  controls?: ReactNode;
  // Comes right under the picture, for what a control up there asks.
  notice?: ReactNode;
  // The main action, always within reach at the bottom.
  dock?: ReactNode;
  children: ReactNode;
} & Pick<ComponentProps<typeof PictureScreen>, "art" | "onHeader"> & { scroll?: Ref<ComponentRef<typeof ScrollView>> }) {
  const { theme } = useApp();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const { heading, picture } = fit(title, dek);
  // With so little height the story needs the picture's place.
  const short = height < SHORT && width > height;
  const size = headingFor(title, { most: short ? "title" : heading, room: usePageRoom(), scale: useTextScale() });
  const name = <Heading size={size}>{title}</Heading>;
  return (
    <View style={{ flex: 1, backgroundColor: theme.palette.paper, paddingBottom: insets.bottom }}>
      <PictureScreen
        {...screen}
        testID={testID}
        size={short ? "none" : picture}
        gap={GAP}
        art={art}
        controls={
          <>
            <BackButton />
            <View style={{ flex: 1, minHeight: MIN_TOUCH, justifyContent: "center" }}>{short ? name : null}</View>
            {controls}
          </>
        }
      >
        {notice}
        <View testID={headerID} style={{ gap: SPACE.xs }}>
          {short ? null : name}
          <Txt tone="muted">
            {dek}
          </Txt>
          {credit ? (
            <Txt size="small" tone="muted">
              {credit}
            </Txt>
          ) : null}
        </View>
        {children}
      </PictureScreen>
      {dock ? (
        <View style={{ width: "100%", maxWidth: PAGE_WIDTH, alignSelf: "center", paddingHorizontal: SPACE.lg, paddingTop: SPACE.sm, paddingBottom: SPACE.md }}>
          {dock}
        </View>
      ) : null}
    </View>
  );
}

// The same way back on a screen that has nothing to show yet.
export function PlainScreen({ testID, children }: { testID: string; children: ReactNode }) {
  return (
    <Screen testID={testID} edges={["top", "bottom"]}>
      <BackButton />
      {children}
    </Screen>
  );
}

type Section = "read" | "explore";

// The story comes first, and the button at its end leads to the rest. The tabs
// are there from then on, in the place where the story starts, so going back
// lands on its first line.
export function useSections(stopVoice: () => void) {
  const { locale } = useApp();
  const insets = useSafeAreaInsets();
  const [section, setSection] = useState<Section>("read");
  const [visited, setVisited] = useState(false);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const header = useRef(0);
  const arriving = useRef(false);
  const t = UI[locale];

  // The voice's controls go with the story, so it stops.
  function show(next: Section) {
    if (next === section) return;
    arriving.current = true;
    if (next === "explore") {
      stopVoice();
      setVisited(true);
    }
    setSection(next);
  }

  return {
    section,
    show,
    visited,
    scroll,
    onHeader: (height: number) => (header.current = height),
    tabs: visited ? (
      <>
        {/* New with every change of section, so its layout tells where the tabs
            are now. The tabs themselves stay, and a screen reader stays on them.
            The margin takes back the page's gap. */}
        <View
          key={section}
          style={{ marginBottom: -GAP }}
          onLayout={({ nativeEvent }) => {
            if (!arriving.current) return;
            arriving.current = false;
            // Below the phone's clock, which covers the top of the page.
            scroll.current?.scrollTo({ y: header.current + nativeEvent.layout.y - insets.top - SPACE.sm, animated: false });
          }}
        />
        <SectionTabs
          value={section}
          onChange={show}
          tabs={[
            { id: "read", label: t.sectionRead },
            { id: "explore", label: t.sectionExplore },
          ]}
        />
      </>
    ) : null,
  };
}
