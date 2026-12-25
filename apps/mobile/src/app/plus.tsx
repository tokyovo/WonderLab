import { FREE_TOPIC_SLUGS } from "@wonderlab/shared";
import { useState } from "react";
import { Linking, View } from "react-native";
import { useApp } from "../app-provider.tsx";
import { PRIVACY_POLICY_URL } from "../config.ts";
import { UI, fill } from "../copy.ts";
import { DEAL } from "../deal.ts";
import { GrownUpScreen } from "../grown-up-gate.tsx";
import { Icon } from "../icon.tsx";
import { LabSample } from "../lab-picture.tsx";
import type { RestoreResult } from "../plus.ts";
import { SPACE } from "../theme.ts";
import { BigButton, Button, Card, Heading, Screen, Title, Txt } from "../ui.tsx";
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
  return (
    <Screen testID="screen-plus" edges={["bottom"]}>
      {plus.kind === "owned" ? null : <Offer />}
      <View testID={`plus-${plus.kind}`} accessibilityLiveRegion="polite">
        <Card>
          <PlusStatus />
        </Card>
      </View>
      {plus.kind === "owned" ? null : (
        <>
          <Restore />
          <Benefits />
        </>
      )}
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

// What it is and what it costs come first. The proof follows below the button.
function Offer() {
  const { locale, theme } = useApp();
  const t = UI[locale];
  const facts = [
    fill(t.plusPlay, { labs: DEAL.more, missions: DEAL.missions }),
    t.plusOnce,
    t.plusFamily,
    t.plusOffline,
    t.plusNoAds,
  ];
  return (
    <View testID="plus-benefits" style={{ gap: SPACE.lg }}>
      <View style={{ gap: SPACE.sm }}>
        <Heading size={32}>{t.plusTitle}</Heading>
        <Txt>{fill(t.plusMore, { more: DEAL.more, total: DEAL.total })}</Txt>
      </View>
      <View testID="plus-facts" style={{ gap: SPACE.sm }}>
        {facts.map((text) => (
          <View key={text} style={{ flexDirection: "row", alignItems: "center", gap: SPACE.md }}>
            <Icon name="check" size={theme.size(24)} tone="ok" />
            <Txt size={17} bold style={{ flex: 1 }}>
              {text}
            </Txt>
          </View>
        ))}
      </View>
    </View>
  );
}

function Benefits() {
  const { locale, theme } = useApp();
  const t = UI[locale];
  return (
    <View style={{ gap: SPACE.lg }}>
      <Txt tone="muted">{fill(t.plusFree, { free: DEAL.free })}</Txt>
      <View testID="plus-labs" style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: SPACE.md }}>
        {PLUS_LABS.map((wonder, i) => (
          <LabSample key={wonder.slug} wonder={wonder} tour={i === 0} />
        ))}
      </View>
      <View testID="plus-list" style={{ gap: SPACE.md }}>
        <Heading size={22}>{fill(t.plusList, { more: DEAL.more })}</Heading>
        {READY_PATHS.map((path) => (
          <View key={path.id} style={{ gap: SPACE.xs }}>
            <Title role="header" style={{ color: theme.world(path.color).deep }}>
              {`${path.icon} ${path.name[locale]}`}
            </Title>
            <Txt size={16}>
              {path.wonders.filter((wonder) => !FREE_TOPIC_SLUGS.includes(wonder.slug)).map((wonder) => wonder.title[locale]).join(" · ")}
            </Txt>
          </View>
        ))}
      </View>
    </View>
  );
}

function PlusStatus() {
  const { locale, plus, plusController } = useApp();
  const t = UI[locale];
  switch (plus.kind) {
    case "owned":
      return (
        <>
          <Heading size={22}>{t.plusOwnedTitle}</Heading>
          <Txt>{t.plusOwnedBody}</Txt>
        </>
      );
    case "pending":
      return <Txt>{t.plusPending}</Txt>;
    case "loading":
      return <Txt tone="muted">{t.plusPriceLoading}</Txt>;
    case "unavailable":
      return (
        <>
          <Txt>{t.plusUnavailable}</Txt>
          <Button testID="plus-retry" icon="again" label={t.retry} onPress={() => void plusController.sync()} />
        </>
      );
    case "offer":
      return (
        <>
          {plus.step === "failed" ? <Txt tone="bad">{t.plusFailed}</Txt> : null}
          <BigButton
            testID="plus-buy"
            label={plus.step === "buying" ? t.plusBuying : `${t.plusBuy} · ${plus.price}`}
            disabled={plus.step === "buying"}
            onPress={plusController.buy}
          />
        </>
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
