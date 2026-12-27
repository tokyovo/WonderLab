import { FREE_TOPIC_SLUGS } from "@wonderlab/shared";
import { useState } from "react";
import { Linking, Pressable, ScrollView, View } from "react-native";
import { useApp } from "../app-provider.tsx";
import { PRIVACY_POLICY_URL } from "../config.ts";
import { UI, fill } from "../copy.ts";
import { DEAL } from "../deal.ts";
import { GrownUpScreen } from "../grown-up-gate.tsx";
import { GRID_GAP } from "../grid.ts";
import { Icon, type IconName } from "../icon.tsx";
import { LabSample } from "../lab-picture.tsx";
import type { ReadyPath } from "../paths.ts";
import { PictureGrid } from "../picture.tsx";
import type { PlusState, RestoreResult } from "../plus.ts";
import { RADIUS, SPACE } from "../theme.ts";
import { BigButton, Button, Card, Cover, Heading, Screen, Title, Txt } from "../ui.tsx";
import { useGrid, useShelf } from "../use-grid.ts";
import { PLUS_LABS, READY_PATHS } from "../wonders.ts";

export default function PlusScreen() {
  return (
    <GrownUpScreen>
      <Plus />
    </GrownUpScreen>
  );
}

function Plus() {
  const { locale, plus } = useApp();
  const t = UI[locale];
  const owned = plus.kind === "owned";
  return (
    <Screen testID="screen-plus" edges={["bottom"]}>
      {owned ? null : <Offer />}
      <Shop kind={plus.kind} />
      {owned ? null : <Benefits />}
      <Button
        testID="plus-privacy"
        variant="quiet"
        icon="open"
        role="link"
        label={t.privacyPolicy}
        onPress={() => void Linking.openURL(PRIVACY_POLICY_URL).catch(() => undefined)}
      />
    </Screen>
  );
}

// With a price the yellow button stands alone, and its terms are right under it.
// Without one there is no button to stand under, so all of it shares a card.
function Shop({ kind }: { kind: PlusState["kind"] }) {
  const t = UI[useApp().locale];
  const status = (
    <View testID={`plus-${kind}`} accessibilityLiveRegion="polite">
      <PlusStatus />
    </View>
  );
  if (kind === "owned") return <Card>{status}</Card>;
  const terms = (
    <Txt bold style={{ textAlign: "center" }}>
      {t.plusOnce}
    </Txt>
  );
  if (kind === "offer")
    return (
      <View style={{ gap: SPACE.sm }}>
        {status}
        {terms}
        <Restore />
      </View>
    );
  return (
    <Card>
      {terms}
      {status}
      <Restore />
    </Card>
  );
}

// The labs themselves come first, then what it is. The price follows at once,
// and all the rest stands below the button.
function Offer() {
  const { locale } = useApp();
  const t = UI[locale];
  const { cell } = useShelf(240, 1);
  return (
    <View testID="plus-benefits" style={{ gap: SPACE.lg }}>
      <ScrollView
        testID="plus-labs"
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginHorizontal: -SPACE.lg }}
        contentContainerStyle={{ gap: GRID_GAP, paddingHorizontal: SPACE.lg }}
      >
        {PLUS_LABS.map((wonder, i) => (
          <LabSample key={wonder.slug} wonder={wonder} width={cell} tour={i === 0} />
        ))}
      </ScrollView>
      <View>
        <Heading size="display">{t.plusTitle}</Heading>
        <Txt size="large">{fill(t.plusMore, { more: DEAL.more, total: DEAL.total })}</Txt>
      </View>
    </View>
  );
}

function Benefits() {
  const { locale, theme } = useApp();
  const t = UI[locale];
  const { cell } = useGrid(130, 2);
  const parts: readonly { readonly icon: IconName; readonly text: string }[] = [
    { icon: "flask", text: fill(t.plusLabs, { more: DEAL.more, missions: DEAL.missions }) },
    { icon: "medal", text: fill(t.plusBadges, { n: DEAL.badges }) },
    { icon: "play", text: fill(t.plusStories, { n: DEAL.stories }) },
    { icon: "book", text: fill(t.plusArticles, { n: DEAL.articles }) },
  ];
  return (
    <>
      <View style={{ gap: SPACE.lg }}>
        <View testID="plus-parts">
          <PictureGrid>
            {parts.map(({ icon, text }) => (
              <Card key={icon} style={{ width: cell, gap: SPACE.sm }}>
                <Icon name={icon} size={theme.size(32)} tone="accent" />
                <Txt bold>{text}</Txt>
              </Card>
            ))}
          </PictureGrid>
        </View>
        <View testID="plus-facts" style={{ gap: SPACE.sm }}>
          {[t.plusLanguages, t.plusFamily, t.plusOffline, t.plusNoAds].map((text) => (
            <View key={text} style={{ flexDirection: "row", alignItems: "center", gap: SPACE.md }}>
              <Icon name="check" size={theme.size(24)} tone="ok" />
              <Txt size="large" style={{ flex: 1 }}>
                {text}
              </Txt>
            </View>
          ))}
        </View>
        <Txt tone="muted">{fill(t.plusFree, { free: DEAL.free })}</Txt>
      </View>
      <View testID="plus-list" style={{ gap: SPACE.md }}>
        <Heading>{fill(t.plusList, { more: DEAL.more })}</Heading>
        <Card style={{ padding: 0, gap: 0, overflow: "hidden" }}>
          {READY_PATHS.map((path, i) => (
            <PlusPath key={path.id} path={path} first={i === 0} />
          ))}
        </Card>
      </View>
    </>
  );
}

// One path, and with a tap the names of all it adds.
function PlusPath({ path, first }: { path: ReadyPath; first: boolean }) {
  const { locale, theme } = useApp();
  const [open, setOpen] = useState(false);
  const added = path.wonders.filter((wonder) => !FREE_TOPIC_SLUGS.includes(wonder.slug));
  const cover = added[0];
  return (
    <Pressable
      testID={`plus-path-${path.id}`}
      accessibilityRole="button"
      accessibilityState={{ expanded: open }}
      onPress={() => setOpen(!open)}
      style={({ pressed }) => ({ padding: SPACE.md, gap: SPACE.sm, borderTopWidth: first ? 0 : 1, borderColor: theme.palette.line, opacity: pressed ? 0.7 : 1 })}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: SPACE.md }}>
        <View style={{ width: 72, height: 52, borderRadius: RADIUS.sm, overflow: "hidden" }}>{cover ? <Cover slug={cover.slug} /> : null}</View>
        <View style={{ flex: 1 }}>
          <Title>{path.name[locale]}</Title>
          <Txt size="small" tone="muted">
            {fill(UI[locale].plusPath, { n: added.length })}
          </Txt>
        </View>
        <Icon name={open ? "up" : "down"} tone="muted" />
      </View>
      {open ? <Txt>{added.map((wonder) => wonder.title[locale]).join(" · ")}</Txt> : null}
    </Pressable>
  );
}

function PlusStatus() {
  const { locale, plus, plusController } = useApp();
  const t = UI[locale];
  switch (plus.kind) {
    case "owned":
      return (
        <View style={{ gap: SPACE.md }}>
          <Heading>{t.plusOwnedTitle}</Heading>
          <Txt>{t.plusOwnedBody}</Txt>
        </View>
      );
    case "pending":
      return (
        <Txt>{t.plusPending}</Txt>
      );
    case "loading":
      return (
        <Txt tone="muted" style={{ textAlign: "center" }}>
          {t.plusPriceLoading}
        </Txt>
      );
    case "unavailable":
      return (
        <View style={{ gap: SPACE.md }}>
          <Txt>{t.plusUnavailable}</Txt>
          <Button testID="plus-retry" icon="again" label={t.retry} onPress={() => void plusController.sync()} />
        </View>
      );
    case "offer":
      return (
        <View style={{ gap: SPACE.md }}>
          {plus.step === "failed" ? <Txt tone="bad">{t.plusFailed}</Txt> : null}
          <BigButton
            testID="plus-buy"
            label={plus.step === "buying" ? t.plusBuying : `${t.plusBuy} · ${plus.price}`}
            disabled={plus.step === "buying"}
            onPress={plusController.buy}
          />
        </View>
      );
    default: {
      const exhaustive: never = plus;
      return exhaustive;
    }
  }
}

function Restore() {
  const { locale, plusController } = useApp();
  const [step, setStep] = useState<"idle" | "checking" | RestoreResult>("idle");
  const t = UI[locale];
  const message = {
    idle: null,
    checking: t.plusRestoring,
    // The status card above already shows what was found.
    found: null,
    none: t.plusRestoreNone,
    unreachable: t.plusUnreachable,
  }[step];
  const restore = async () => {
    setStep("checking");
    setStep(await plusController.restore());
  };
  return (
    <View style={{ gap: SPACE.sm }}>
      <Button
        testID="plus-restore"
        variant="quiet"
        label={t.plusRestore}
        disabled={step === "checking"}
        onPress={() => void restore()}
      />
      {message ? (
        <View testID="plus-restore-result" accessibilityLiveRegion="polite">
          <Txt tone="muted">{message}</Txt>
        </View>
      ) : null}
    </View>
  );
}
