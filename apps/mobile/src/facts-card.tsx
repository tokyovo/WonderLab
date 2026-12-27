import Constants from "expo-constants";
import { useState } from "react";
import { Linking, View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { REPORT_EMAIL } from "./config.ts";
import { UI, fill } from "./copy.ts";
import { reportMailUrl } from "./report.ts";
import { SPACE } from "./theme.ts";
import { Button, Card, Heading, Txt } from "./ui.tsx";

export function FactsCard() {
  const { locale } = useApp();
  const t = UI[locale];
  return (
    <Card testID="settings-facts">
      <Heading>{t.factsTitle}</Heading>
      <Txt>{t.factsBody}</Txt>
      {REPORT_EMAIL === null ? null : <ReportMistake email={REPORT_EMAIL} />}
    </Card>
  );
}

function ReportMistake({ email }: { email: string }) {
  const { locale } = useApp();
  const [failed, setFailed] = useState(false);
  const t = UI[locale];
  const open = () => {
    setFailed(false);
    // Android rejects when no app can write mail.
    Linking.openURL(reportMailUrl(email, locale, Constants.expoConfig?.version ?? "")).catch(() => setFailed(true));
  };
  return (
    <View style={{ gap: SPACE.sm }}>
      <Button testID="settings-report" icon="mail" label={t.reportMistake} accessibilityHint={t.reportHint} onPress={open} />
      <Txt size="small" tone="muted">
        {t.reportHint}
      </Txt>
      {failed ? (
        <View testID="settings-report-failed" accessibilityLiveRegion="polite">
          <Txt tone="bad">{fill(t.reportNoMail, { email })}</Txt>
        </View>
      ) : null}
    </View>
  );
}
