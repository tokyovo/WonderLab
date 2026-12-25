// The playable lab of a wonder, one component per engine.
//
// Stable testIDs. A slider called `x` also has `x-minus`, `x-plus` and `x-value`.
//   every lab   lab-scene, lab-status, lab-reset, lab-controls in the player (and lab-broken with lab-retry if a lab crashes)
//   float       lab-cargo (drag), lab-add, lab-remove, lab-size (slider), lab-material-N
//   launch      lab-part-tank, lab-part-engine (drag), lab-launch, lab-engines, lab-tanks (sliders)
//   orbit       lab-body (drag), lab-back, lab-forward (5 degrees each)
//   waves       lab-wave, lab-finder (drag), lab-rate (slider), lab-strength-minus, lab-strength-plus
//   particles   lab-gauge (drag), lab-less, lab-more, lab-value (slider)
//   mix         lab-item-N (drag), lab-vessel, lab-add-N
//   tune        lab-slider-N (slider), lab-reading (words above the picture), lab-hand (touch the picture)
//   grow        lab-meadow, lab-timeline (drag), lab-next (lab-again at the end), lab-place-N, lab-share-N
//   arrange     lab-card-N (drag), lab-spot-N, lab-tray, lab-check
//   scale       lab-zoom (drag), lab-smaller, lab-bigger (a quarter power each)
import type { Lab, Locale } from "@wonderlab/shared";
import { Component, useState, type ReactNode } from "react";
import { Text, View } from "react-native";
import { useApp } from "../app-provider.tsx";
import { ArrangeLab } from "./arrange.tsx";
import { FloatLab } from "./float.tsx";
import { GrowLab } from "./grow.tsx";
import { LabButton, lettering, say } from "./kit.tsx";
import { LaunchLab } from "./launch.tsx";
import { MixLab } from "./mix.tsx";
import { OrbitLab } from "./orbit.tsx";
import { ParticlesLab } from "./particles.tsx";
import { ScaleLab } from "./scale.tsx";
import { TuneLab } from "./tune.tsx";
import { LabRoomContext, type LabRoom, useStill } from "./room.ts";
import type { LabProps } from "./use-lab.ts";
import { WavesLab } from "./waves.tsx";

export type LabViewProps = LabProps<Lab>;

export function LabView({ room = null, ...props }: LabViewProps & { readonly room?: LabRoom | null }) {
  // A new key builds the lab from scratch after a crash.
  const [attempt, setAttempt] = useState(0);
  return (
    <Guard key={attempt} fallback={<Broken locale={props.locale} accent={props.accent} onRetry={() => setAttempt(attempt + 1)} />}>
      <LabRoomContext.Provider value={room}>
        <Engine {...props} />
      </LabRoomContext.Provider>
    </Guard>
  );
}

// One broken lab must never take the whole screen with it.
class Guard extends Component<{ readonly fallback: ReactNode; readonly children: ReactNode }, { readonly failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function Broken({ locale, accent, onRetry }: { locale: Locale; accent: string; onRetry: () => void }) {
  const { theme } = useApp();
  const still = useStill();
  if (still) return null;
  return (
    <View testID="lab-broken" accessibilityLiveRegion="polite" style={{ gap: 14, padding: 20, borderRadius: 28, backgroundColor: theme.palette.card, borderWidth: theme.highContrast ? 2 : 1, borderColor: theme.palette.line }}>
      <Text allowFontScaling={false} style={{ fontSize: 56, textAlign: "center" }}>🙈</Text>
      <Text style={{ ...lettering(theme, "strong", theme.size(17)), color: theme.palette.ink, textAlign: "center" }}>
        {say(locale, "Oops! This lab tripped over. It's not your fault.", "Ối! Phòng thí nghiệm bị vấp ngã rồi. Không phải lỗi của bạn đâu.")}
      </Text>
      <LabButton testID="lab-retry" icon="🔧" label={say(locale, "Fix it and try again", "Sửa lại và thử tiếp")} fill={accent} onPress={onRetry} />
    </View>
  );
}

function Engine({ lab, ...rest }: LabViewProps) {
  switch (lab.engine) {
    case "float":
      return <FloatLab lab={lab} {...rest} />;
    case "launch":
      return <LaunchLab lab={lab} {...rest} />;
    case "orbit":
      return <OrbitLab lab={lab} {...rest} />;
    case "waves":
      return <WavesLab lab={lab} {...rest} />;
    case "particles":
      return <ParticlesLab lab={lab} {...rest} />;
    case "mix":
      return <MixLab lab={lab} {...rest} />;
    case "tune":
      return <TuneLab lab={lab} {...rest} />;
    case "grow":
      return <GrowLab lab={lab} {...rest} />;
    case "arrange":
      return <ArrangeLab lab={lab} {...rest} />;
    case "scale":
      return <ScaleLab lab={lab} {...rest} />;
  }
}
