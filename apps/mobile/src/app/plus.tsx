import { FREE_TOPIC_SLUGS, TOPICS } from "@wonderlab/shared";
import { useState } from "react";
import { Linking, View } from "react-native";
import { useApp } from "../app-provider.tsx";
import { PRIVACY_POLICY_URL } from "../config.ts";
import { UI } from "../copy.ts";
import { GrownUpScreen } from "../grown-up-gate.tsx";
import type { RestoreResult } from "../plus.ts";
import { SPACE } from "../theme.ts";
import { Button, Card, Heading, Screen, Txt } from "../ui.tsx";

const TOTAL = TOPICS.length;
const FREE = FREE_TOPIC_SLUGS.length;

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
      {plus.kind === "owned" ? null : <Benefits />}
      <View testID={`plus-${plus.kind}`} accessibilityLiveRegion="polite">
        <Card>
          <PlusStatus />
        </Card>
      </View>
      {plus.kind === "owned" ? null : <Restore />}
      <Button
        testID="plus-privacy"
        role="link"
        label={t.privacyPolicy}
        onPress={() => void Linking.openURL(PRIVACY_POLICY_URL).catch(() => undefined)}
      />
    </Screen>
  );
}

function Benefits() {
  const { locale } = useApp();
  const t = UI[locale];
  const benefits = [
    t.plusMore.replace("{more}", String(TOTAL - FREE)).replace("{total}", String(TOTAL)),
    t.plusPlay,
    t.plusDepths,
    t.plusFree.replace("{free}", String(FREE)),
  ];
  return (
    <View testID="plus-benefits" style={{ gap: SPACE.sm }}>
      <Heading size={26}>{t.plusTitle}</Heading>
      <Heading size={18}>{t.plusWhat}</Heading>
      {benefits.map((benefit) => (
        <Txt key={benefit}>• {benefit}</Txt>
      ))}
      <Txt bold>{t.plusTerms}</Txt>
      <Txt>{t.plusGrownUp}</Txt>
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
          <Button testID="plus-retry" label={t.retry} onPress={() => void plusController.sync()} />
        </>
      );
    case "offer":
      return (
        <>
          {plus.step === "failed" ? <Txt tone="bad">{t.plusFailed}</Txt> : null}
          <Button
            testID="plus-buy"
            variant="primary"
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
