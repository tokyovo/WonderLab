import type { Lab, Locale } from "@wonderlab/shared";
import { Text, View } from "react-native";
import { useApp } from "../app-provider.tsx";

export type LabViewProps = {
  readonly lab: Lab;
  readonly locale: Locale;
  readonly accent: string;
  readonly onMission: (index: 0 | 1 | 2) => void;
};

export function LabView({ lab }: LabViewProps) {
  const { theme } = useApp();
  return (
    <View>
      <Text testID="lab-status" style={{ color: theme.palette.ink, fontSize: theme.size(18) }}>
        {lab.engine}
      </Text>
    </View>
  );
}
