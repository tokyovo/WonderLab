import { Path } from "react-native-svg";
import { Emoji } from "../kit.tsx";
import { sway, useLoop, useSpring } from "../motion.ts";
import { Backdrop, Cloud, hill } from "./paint.tsx";
import type { SceneProps } from "./types.ts";

const SKY = { low: ["#5B6B8C", "#B9C4D6"], good: ["#7CC8F0", "#FFE9B8"], high: ["#E4572E", "#FFD166"] } as const;

// Stands in for a scene that is not drawn yet.
export function Plain({ mood, level, icon, reducedMotion }: SceneProps) {
  const loop = useLoop(!reducedMotion, 2600);
  const size = useSpring(0.6 + level * 0.8, reducedMotion);
  return (
    <>
      <Backdrop id={`plain-${mood}`} stops={SKY[mood]}>
        <Cloud x={80} y={60} opacity={0.8} />
        <Cloud x={280} y={90} s={0.8} opacity={0.6} />
        <Path d={hill(230, 200, 226, 206)} fill="#5FA36A" />
        <Path d={hill(262, 240, 256, 244)} fill="#3F8F4F" />
      </Backdrop>
      <Emoji x={180} y={160} size={90} scale={size} rotate={mood === "high" ? 8 : 0} dy={sway(loop, 5)}>{icon}</Emoji>
    </>
  );
}
