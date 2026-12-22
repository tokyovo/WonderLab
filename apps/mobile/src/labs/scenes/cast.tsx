import { Circle, Ellipse, G, Path, Rect } from "react-native-svg";
import { blend } from "../kit.tsx";
import { Face, type Expression } from "./paint.tsx";

type Spot = { x: number; y: number; s?: number };

// Mimi the cat turns up wherever a scene needs someone to try things out.
export function CatHead({ x, y, s = 1, look, fill = "#F6A04D" }: Spot & { look: Expression; fill?: string }) {
  const dark = blend(fill, "#5A2A12", 0.35);
  return (
    <G transform={`translate(${x} ${y}) scale(${s})`}>
      <Path d="M-19 -5 L-18 -25 L-5 -15 Q0 -16 5 -15 L18 -25 L19 -5 Q24 4 18 12 Q10 19 0 19 Q-10 19 -18 12 Q-24 4 -19 -5 Z" fill={fill} stroke={dark} strokeWidth={1.6} strokeLinejoin="round" />
      <Path d="M-15.5 -10 L-15 -19 L-9 -14 Z M15.5 -10 L15 -19 L9 -14 Z" fill="#FFC7C7" />
      <Path d="M-4 -14 V-8 M0 -15 V-7 M4 -14 V-8" stroke={dark} strokeWidth={2} strokeLinecap="round" />
      <Path d="M-15 6 L-26 3 M-15 9 L-25 11 M15 6 L26 3 M15 9 L25 11" stroke={dark} strokeWidth={1.2} strokeLinecap="round" />
      <Ellipse cy={9} rx={10} ry={7.5} fill="#fff" opacity={0.75} />
      <Face x={0} y={2} s={13} look={look} />
      <Path d="M-2 3.4 H2 L0 5.8 Z" fill="#D9534F" />
    </G>
  );
}

// A sitting cat, seen from the front. (x, y) is where it touches the ground.
export function Cat({ x, y, s = 1, look, fill = "#F6A04D" }: Spot & { look: Expression; fill?: string }) {
  const dark = blend(fill, "#5A2A12", 0.35);
  return (
    <G transform={`translate(${x} ${y}) scale(${s})`}>
      <Path d="M12 -4 Q30 -2 27 -18 Q26 -25 21 -23" stroke={dark} strokeWidth={6.5} strokeLinecap="round" fill="none" />
      <Path d="M12 -4 Q30 -2 27 -18 Q26 -25 21 -23" stroke={fill} strokeWidth={4} strokeLinecap="round" fill="none" />
      <Path d="M-9 -30 Q-19 -10 -15 0 H15 Q19 -10 9 -30 Z" fill={fill} stroke={dark} strokeWidth={1.6} />
      <Ellipse cy={-11} rx={7.5} ry={10} fill="#fff" opacity={0.75} />
      <Path d="M-12 0 Q-12 -6 -6.5 -6 Q-1.5 -6 -1.5 0 Z M12 0 Q12 -6 6.5 -6 Q1.5 -6 1.5 0 Z" fill="#fff" stroke={dark} strokeWidth={1.2} />
      <CatHead x={0} y={-39} look={look} fill={fill} />
    </G>
  );
}

export function House({ x, y, s = 1, wall = "#FFF3DC", roof = "#D9603B", lit = "#FFD166" }: Spot & { wall?: string; roof?: string; lit?: string }) {
  return (
    <G transform={`translate(${x} ${y}) scale(${s})`}>
      <Rect x={-13} y={-18} width={26} height={18} fill={wall} />
      <Path d="M-17 -17 L0 -31 L17 -17 Z" fill={roof} />
      <Rect x={-9} y={-13} width={7} height={7} rx={1} fill={lit} />
      <Path d="M2 0 V-9 Q5 -12 8 -9 V0 Z" fill="#8A5A3C" />
    </G>
  );
}

export function Clock({ x, y, r, share, rim }: { x: number; y: number; r: number; share: number; rim: string }) {
  const a = Math.min(0.9999, share) * Math.PI * 2;
  return (
    <G transform={`translate(${x} ${y})`}>
      <Circle r={r} fill="#fff" stroke={rim} strokeWidth={r * 0.2} />
      {share > 0 ? <Path d={`M0 0 V${-r * 0.8} A${r * 0.8} ${r * 0.8} 0 ${a > Math.PI ? 1 : 0} 1 ${Math.sin(a) * r * 0.8} ${-Math.cos(a) * r * 0.8} Z`} fill={rim} opacity={0.35} /> : null}
      {[0, 90, 180, 270].map((d) => <Path key={d} transform={`rotate(${d})`} d={`M0 ${-r * 0.8} v${r * 0.16}`} stroke="#1D2338" strokeWidth={r * 0.09} strokeLinecap="round" />)}
    </G>
  );
}
