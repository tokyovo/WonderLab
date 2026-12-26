import { useApp } from "./app-provider.tsx";
import { UI } from "./copy.ts";
import { canReportCrashes, crashReportsOn } from "./crash-report-phone.ts";
import { SwitchRow } from "./switch-row.tsx";
import { Card, Heading, Txt } from "./ui.tsx";

export function CrashReportsCard() {
  const { family, dispatch, locale } = useApp();
  const t = UI[locale];
  if (!canReportCrashes) return null;
  const on = crashReportsOn(family.crashReports);
  return (
    <Card testID="settings-crash-reports">
      <Heading>{t.crashReports}</Heading>
      <Txt tone="muted">{t.crashReportsAbout}</Txt>
      <SwitchRow
        testID="settings-crash-reports-toggle"
        on={on}
        label={on ? t.crashReportsOn : t.crashReportsOff}
        spoken={t.crashReports}
        onChange={() => dispatch({ type: "setCrashReports", on: !on })}
      />
    </Card>
  );
}
