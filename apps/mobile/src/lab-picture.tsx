// A lab as a picture: its own scene at one setting, without anything to press.
// It cannot be touched and is not read aloud.
import type { Lab, Wonder } from "@wonderlab/shared";
import { useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import { useApp } from "./app-provider.tsx";
import { LabView } from "./labs/index.tsx";
import { LabStillContext } from "./labs/room.ts";
import { useReducedMotion } from "./motion.tsx";
import { RADIUS, SPACE } from "./theme.ts";
import { Title } from "./ui.tsx";

// Flatter or taller than this, a scene no longer fills its box.
export const LAB_ASPECT = 1.45;
const nothing = () => undefined;

// Fills the box around it. It glides to a new input if it `moves`.
export function LabPicture({ lab, input, accent, moves = false }: { lab: Lab; input: unknown; accent: string; moves?: boolean }) {
  const { locale } = useApp();
  const still = useMemo(() => ({ input, moves }), [input, moves]);
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      aria-hidden
      style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, pointerEvents: "none" }}
    >
      <LabStillContext.Provider value={still}>
        <LabView lab={lab} locale={locale} accent={accent} onMission={nothing} />
      </LabStillContext.Provider>
    </View>
  );
}

const STEP_MS = 3500;

// A real lab for the grown-ups' page. With `tour` it steps through its story pictures.
export function LabSample({ wonder, width, tour = false }: { wonder: Wonder; width: number; tour?: boolean }) {
  const { locale, theme } = useApp();
  const still = useReducedMotion();
  const shots = useMemo(() => (wonder.lab.shots ?? []).filter((shot) => shot !== null), [wonder]);
  const [at, setAt] = useState(0);
  const steps = tour && !still && shots.length > 1;
  useEffect(() => {
    if (!steps) return;
    const timer = setInterval(() => setAt((now) => (now + 1) % shots.length), STEP_MS);
    return () => clearInterval(timer);
  }, [steps, shots.length]);
  return (
    <View testID={`lab-picture-${wonder.slug}`} style={{ width, gap: SPACE.xs }}>
      <View style={{ aspectRatio: LAB_ASPECT, borderRadius: RADIUS.md, overflow: "hidden", borderWidth: theme.highContrast ? 2 : 0, borderColor: theme.palette.ink, backgroundColor: theme.world(wonder.color).soft }}>
        <LabPicture lab={wonder.lab} input={shots[at] ?? shots[0]} accent={theme.world(wonder.color).deep} moves={steps} />
      </View>
      <Title style={{ textAlign: "center" }}>{wonder.title[locale]}</Title>
    </View>
  );
}
