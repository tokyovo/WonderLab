import { memo, type ReactNode } from "react";
import { View } from "react-native";
import Svg, { Circle, Ellipse, G, Path, Rect } from "react-native-svg";
import { Layer, type Motion } from "../kit.tsx";
import { Face } from "./paint.tsx";

export type KindName = "moth-pale" | "moth-dark" | "moth-bright" | "germ-green" | "germ-round" | "germ-spiky" | "germ-rod" | "germ-cube";

type Wings = { wing: string; edge: string; speck: string; body: string };
// A peppered moth at rest, seen from above: long front wings spread flat.
const Moth = ({ wing, edge, speck, body }: Wings) => (
  <G strokeLinejoin="round" strokeLinecap="round">
    <Path d="M-3 0 Q-17 0 -20 13 Q-12 19 -2 9 Z M3 0 Q17 0 20 13 Q12 19 2 9 Z" fill={wing} stroke={edge} strokeWidth={2} />
    <Path d="M-2 -8 Q-16 -15 -30 -9 Q-29 3 -20 8 Q-10 8 -2 4 Z M2 -8 Q16 -15 30 -9 Q29 3 20 8 Q10 8 2 4 Z" fill={wing} stroke={edge} strokeWidth={2} />
    <Path d="M-22 -7 l2 5 l-3 4 M-13 -8 l2 6 l-3 5 M22 -7 l-2 5 l3 4 M13 -8 l-2 6 l3 5" stroke={speck} strokeWidth={2.4} fill="none" />
    <G fill={speck}><Circle cx={-26} cy={-5} r={1.6} /><Circle cx={26} cy={-5} r={1.6} /><Circle cx={-7} cy={-3} r={1.6} /><Circle cx={7} cy={-3} r={1.6} /><Circle cx={-12} cy={11} r={1.7} /><Circle cx={12} cy={11} r={1.7} /></G>
    <Path d="M-2 -11 Q-5 -18 -11 -19 M2 -11 Q5 -18 11 -19" stroke={edge} strokeWidth={2} fill="none" />
    <Ellipse cy={1} rx={4} ry={12} fill={body} stroke={edge} strokeWidth={1.6} />
  </G>
);

const ART: Record<KindName, ReactNode> = {
  "moth-pale": <Moth wing="#F4EFDF" edge="#6E6554" speck="#8B8370" body="#D8CFB8" />,
  "moth-dark": <Moth wing="#3B3A46" edge="#8A889C" speck="#7D7B90" body="#24232C" />,
  "moth-bright": <Moth wing="#FF9430" edge="#A3400C" speck="#FFE08A" body="#D9601A" />,
  "germ-green": <><Path d="M0 -25 Q9 -26 13 -18 Q24 -16 23 -5 Q30 5 21 13 Q18 24 6 22 Q-4 29 -12 21 Q-24 20 -23 8 Q-30 -2 -21 -10 Q-19 -22 -8 -20 Q-5 -25 0 -25 Z" fill="#8CC25A" stroke="#4B7A28" strokeWidth={3} strokeLinejoin="round" /><Circle cx={-9} cy={-12} r={3.5} fill="#D3EDB0" /><Face x={0} y={3} s={13} look="sleepy" /></>,
  "germ-round": <><Circle r={21} fill="#F4A261" stroke="#B4602A" strokeWidth={3} /><Circle cx={-9} cy={-12} r={3.5} fill="#FFD9B0" /><Face x={0} y={3} s={13} look="happy" /></>,
  "germ-spiky": <><Path d="M0 -29 L6 -18 L18 -23 L18 -10 L29 -6 L20 3 L27 14 L14 15 L11 27 L0 19 L-11 27 L-14 15 L-27 14 L-20 3 L-29 -6 L-18 -10 L-18 -23 L-6 -18 Z" fill="#9B5DE5" stroke="#5B2A9E" strokeWidth={3} strokeLinejoin="round" /><Face x={0} y={2} s={12} look="happy" ink="#1E0B38" /></>,
  "germ-rod": <><Rect x={-27} y={-14} width={54} height={28} rx={14} fill="#B08BE0" stroke="#6A429F" strokeWidth={3} /><Path d="M-17 -8 H-4" stroke="#E3D2FA" strokeWidth={4} strokeLinecap="round" /><Face x={4} y={1} s={11} look="calm" /></>,
  "germ-cube": <><Rect x={-19} y={-19} width={38} height={38} rx={7} fill="#FF9D4D" stroke="#A9500F" strokeWidth={3} /><Path d="M-12 -12 H-3" stroke="#FFE0BD" strokeWidth={4} strokeLinecap="round" /><Face x={0} y={2} s={12} look="happy" /></>,
};

const Picture = memo(function Picture({ name }: { name: KindName }) {
  return <Svg width="100%" height="100%" viewBox="-32 -32 64 64">{ART[name]}</Svg>;
});

// One creature in the scene, centred on (x, y) in scene units.
export const KindArt = memo(function KindArt({ name, x, y, size, ...motion }: { name: KindName; x: number; y: number; size: number } & Motion) {
  return <Layer x={x - size / 2} y={y - size / 2} w={size} h={size} {...motion}><Picture name={name} /></Layer>;
});

// The same creature beside its name, in plain points.
export const KindIcon = ({ name, size }: { name: KindName; size: number }) => <View style={{ width: size, height: size }}><Picture name={name} /></View>;
