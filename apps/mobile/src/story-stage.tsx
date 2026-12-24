// The picture on a Discover card: the wonder's own lab as the card explains it,
// or the card's emoji on a stage in the wonder's colors, with a different
// backdrop each time so the cards do not look alike.
import type { Lab } from "@wonderlab/shared";
import type { ReactNode } from "react";
import { View } from "react-native";
import Svg, { Circle, Ellipse, G, Path, Rect } from "react-native-svg";
import { useApp } from "./app-provider.tsx";
import { LAB_ASPECT, LabPicture } from "./lab-picture.tsx";
import { Bob } from "./motion.tsx";
import type { World } from "./theme.ts";
import { Emoji } from "./ui.tsx";

const W = 320;
const H = 200;

// Large text needs the room more than the picture does.
export function useStageAspect(): number {
  const { theme } = useApp();
  return theme.size(10) > 13 ? 2.2 : 1.6;
}

const star = (x: number, y: number, r: number) =>
  `M${x} ${y - r}L${x + r * 0.28} ${y - r * 0.28}L${x + r} ${y}L${x + r * 0.28} ${y + r * 0.28}L${x} ${y + r}L${x - r * 0.28} ${y + r * 0.28}L${x - r} ${y}L${x - r * 0.28} ${y - r * 0.28}Z`;

const BACKDROPS: readonly ((world: World) => ReactNode)[] = [
  // Spotlight
  (world) => (
    <G>
      <Path d={`M160 -30L40 ${H}H280Z`} fill="#FFFFFF" opacity={0.35} />
      <Path d={star(44, 50, 14)} fill="#FFFFFF" />
      <Path d={star(276, 40, 18)} fill="#FFFFFF" />
      <Path d={star(252, 104, 9)} fill={world.deep} opacity={0.5} />
      <Path d={star(72, 112, 8)} fill={world.deep} opacity={0.5} />
    </G>
  ),
  // Sun over hills
  (world) => (
    <G>
      <Circle cx={160} cy={96} r={92} fill="#FFFFFF" opacity={0.3} />
      <Circle cx={160} cy={96} r={66} fill="#FFFFFF" opacity={0.4} />
      <Path d={`M0 ${H}V136Q52 84 112 142T230 134Q276 96 ${W} 124V${H}Z`} fill={world.deep} opacity={0.35} />
    </G>
  ),
  // Bubbles
  (world) => (
    <G>
      <Circle cx={160} cy={100} r={78} fill="#FFFFFF" opacity={0.4} />
      <Circle cx={44} cy={58} r={24} fill="#FFFFFF" opacity={0.45} />
      <Circle cx={82} cy={116} r={11} fill={world.deep} opacity={0.35} />
      <Circle cx={274} cy={48} r={16} fill={world.deep} opacity={0.35} />
      <Circle cx={262} cy={108} r={26} fill="#FFFFFF" opacity={0.45} />
      <Circle cx={226} cy={28} r={8} fill="#FFFFFF" />
    </G>
  ),
  // Paper rays
  (world) => (
    <G>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((turn) => (
        <Path key={turn} d="M160 100L140 -140H180Z" fill="#FFFFFF" opacity={0.3} rotation={turn} origin="160, 100" />
      ))}
      <Circle cx={160} cy={100} r={62} fill="#FFFFFF" opacity={0.45} />
      <Rect x={30} y={34} width={16} height={16} rx={3} fill={world.deep} opacity={0.4} rotation={20} origin="38, 42" />
      <Rect x={270} y={92} width={20} height={20} rx={4} fill={world.deep} opacity={0.4} rotation={-18} origin="280, 102" />
    </G>
  ),
];

export function StoryStage({ icon, card, world, lab, shot = null }: { icon: string; card: number; world: World; lab?: Lab; shot?: unknown }) {
  const { theme } = useApp();
  const flat = useStageAspect();
  const aspect = lab && shot !== null ? LAB_ASPECT : flat;
  const backdrop = BACKDROPS[card % BACKDROPS.length];
  return (
    <View
      testID="story-stage"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{
        width: "100%",
        aspectRatio: aspect,
        borderRadius: 24,
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: theme.highContrast ? world.soft : world.bright,
        borderWidth: theme.highContrast ? 2 : 0,
        borderColor: theme.palette.ink,
      }}
    >
      {theme.highContrast ? null : (
        <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
          <Svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice">
            {backdrop?.(world)}
            <Ellipse cx={160} cy={198} rx={190} ry={42} fill={world.deep} />
            <Ellipse cx={160} cy={172} rx={58} ry={9} fill="#000000" opacity={0.22} />
          </Svg>
        </View>
      )}
      {lab && shot !== null ? <LabPicture lab={lab} input={shot} accent={world.deep} /> : (
        <Bob>
          <Emoji size={aspect > 2 ? 78 : 104}>{icon}</Emoji>
        </Bob>
      )}
    </View>
  );
}
