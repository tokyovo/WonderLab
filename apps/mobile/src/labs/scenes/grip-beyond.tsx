// What there is to grab in the sky, in space and inside a head.
import { t, type TuneScene } from "@wonderlab/shared";
import { Path } from "react-native-svg";
import { clamp } from "../kit.tsx";
import { useSpring } from "../motion.ts";
import { carry, onward, smooth, spin, stretch, stroke, swings, type Point } from "./gestures.ts";
import { by, circle, DOWN, LEFT, near, RIGHT, turned, UP } from "./grip-kit.tsx";
import type { Grip } from "./hands.tsx";
import { lerp, Piece } from "./paint.tsx";
import { hue } from "./space.tsx";

const [LAMP, IRIS] = [{ x: 306, y: 58 }, { x: 170, y: 172 }];
const eye: Grip = {
  zones: ({ fractions: [, wide = 0] }, hand) => {
    const rim = 170 + 45 * lerp(0.36, 1, wide);
    return [
      {
        id: "lamp", sliders: [0], at: by(LAMP, 0, 28), sign: "spin", demo: [90, 150, 210, 270, 330, 390, 450].map((d) => turned(by(LAMP, 28, 0), LAMP, d)),
        say: t("Twist the lamp to make it brighter", "Vặn đèn vòng vòng cho sáng hơn"),
        hit: (p) => near(p, LAMP, 48), grab: spin(hand, 0, LAMP, 16),
      },
      {
        id: "pupil", sliders: [1], at: { x: rim, y: 172 }, sign: "x", demo: [{ x: rim + 34, y: 172 }],
        say: t("Pull outward to open the pupil wider", "Kéo ra để đồng tử mở to hơn"),
        hit: (p) => near(p, IRIS, 66), grab: stretch(hand, 1, IRIS, 4),
      },
    ];
  },
};

const PLANE = { x: 180, y: 150 };
const wing: Grip = {
  zones: ({ fractions: [, tilt = 0, size = 0], mood }, hand) => {
    const height = { low: 48, good: 0, high: -50 }[mood];
    const on = (x: number, y: number) => by(turned({ x, y }, PLANE, -lerp(1, 24, tilt)), 0, height);
    const s = lerp(0.62, 1.3, size);
    const [nose, tip] = [on(286, 151), on(178 - 14 * s, 158 + 54 * s)];
    return [
      {
        id: "nose", sliders: [1], at: nose, sign: "y", demo: [by(nose, -12, -56)],
        say: t("Lift the nose to tilt the wings", "Nâng mũi máy bay để cánh nghiêng lên"),
        hit: (p) => near(p, nose, 40), grab: carry(hand, 1, UP, 6),
      },
      {
        id: "tip", sliders: [2], at: tip, sign: "any", demo: [by(tip, -10, 40)],
        say: t("Pull the wing to make it bigger", "Kéo cánh ra cho to hơn"),
        hit: (p) => near(p, tip, 36), grab: carry(hand, 2, DOWN, 9),
      },
      {
        id: "wind", sliders: [0], at: { x: 330, y: 226 }, sign: "x", demo: [{ x: 220, y: 226 }],
        say: t("Swipe left to rush faster through the air", "Vuốt sang trái để lao nhanh hơn"),
        hit: (p) => p.y > 206 || p.x < 66 || p.x > 314, grab: stroke(hand, 0, LEFT, 13),
      },
    ];
  },
};

// Along the drawn ring, which leans by 9 degrees. Ice farther out goes round more slowly.
const TILT = { x: Math.cos((9 * Math.PI) / 180), y: -Math.sin((9 * Math.PI) / 180) };
const onRing = (r: number) => ({ x: 177.5 + r * TILT.x, y: 134.2 + r * TILT.y });
const [NEAR_IN, FAR_OUT] = [86, 158];
const rings: Grip = {
  zones: ({ fractions: [, lap = 0] }, hand) => {
    const lump = onRing(lerp(NEAR_IN, FAR_OUT, lap));
    const calm = onRing(-96);
    return [
      {
        id: "lump", sliders: [1], at: lump, sign: "x", demo: [onRing(lap > 0.5 ? NEAR_IN : FAR_OUT)],
        say: t("Pull the ice farther out for a slower lap", "Kéo tảng băng ra xa để bay chậm hơn"),
        hit: (p) => near(p, lump, 27), grab: carry(hand, 1, TILT, (FAR_OUT - NEAR_IN) / 8),
      },
      {
        id: "calm", sliders: [0], at: calm, sign: "x", demo: [onRing(-20), calm, onRing(-20), calm],
        say: t("Stroke along the ring to smooth the ice flat", "Vuốt dọc vành đai để băng xẹp xuống"),
        hit: (p) => Math.abs(p.y - 134 + (p.x - 180) * 0.158) < 62 && !near(p, { x: 306, y: 250 }, 46), grab: smooth(hand, 0, 8),
      },
    ];
  },
  Extra: function Lump({ fractions: [, lap = 0], still }) {
    const out = useSpring(lerp(NEAR_IN, FAR_OUT, lap) - NEAR_IN, still, { friction: 9 });
    const at = onRing(NEAR_IN);
    return (
      <Piece x={at.x - 24} y={at.y - 24} w={48} h={48} dx={out}>
        <Path transform={`translate(${at.x} ${at.y})`} d="M-17 -4 L-6 -17 L10 -14 L19 0 L9 16 L-10 15 Z" fill="#D7F0FF" stroke="#4E7EA6" strokeWidth={2.5} strokeLinejoin="round" />
      </Piece>
    );
  },
};

const storm: Grip = {
  zones: ({ fractions: [rough = 0] }, hand) => {
    const rock = { x: 180, y: clamp(236 + lerp(60, 0, rough), 236, 272) };
    return [
      {
        id: "belt", sliders: [1], at: { x: 306, y: 74 }, sign: "x", demo: [{ x: 120, y: 74 }],
        say: t("Swipe left to blow harder", "Vuốt sang trái cho gió mạnh lên"),
        hit: (p) => p.y < 104, grab: stroke(hand, 1, LEFT, 24),
      },
      {
        id: "rock", sliders: [0], at: rock, sign: "y", demo: [by(rock, 0, 48)],
        say: t("Push the rough rocks down", "Đẩy đá gồ ghề xuống sâu"),
        hit: (p) => p.y > 206, grab: stroke(hand, 0, DOWN, 12),
      },
    ];
  },
};

const HEAD = { x: 236, y: 236 };
const BOW = { x: 112, y: 284 };
// Violet on the left end of the little rainbow, red on the right.
const onBow = (share: number, r = 43): Point => ({ x: BOW.x - r * Math.cos(share * Math.PI), y: BOW.y - r * Math.sin(share * Math.PI) });
const BOW_PARTS = 15;
const sky: Grip = {
  zones: ({ fractions: [color = 0, low = 0] }, hand) => {
    const sun = (share: number) => turned({ x: HEAD.x, y: HEAD.y - 190 }, HEAD, -84 * share);
    const pick = (p: Point) => {
      const turn = Math.atan2(BOW.y - p.y, BOW.x - p.x) / Math.PI;
      // Below the bow, the nearer end counts.
      hand.set(0, lerp(400, 700, turn < 0 ? (turn < -0.5 ? 1 : 0) : turn));
    };
    return [
      {
        id: "color", sliders: [0], at: onBow(color), sign: "any", demo: [0.75, 0.5, 0.25].map((s) => onBow(s)),
        say: t("Slide along the rainbow to pick a color", "Vuốt cầu vồng để chọn màu"),
        hit: (p) => near(p, BOW, 68),
        grab: (from) => {
          pick(from);
          return { move: pick };
        },
      },
      {
        id: "sun", sliders: [1], at: sun(low), sign: "any", demo: [0.3, 0.6, 0.9].map((s) => sun(lerp(low, 1, s))),
        say: t("Pull the Sun down toward the horizon", "Kéo Mặt Trời xuống gần chân trời"),
        hit: (p) => near(p, sun(low), 40), grab: spin(hand, 1, HEAD, -84 / 37),
      },
    ];
  },
  Extra: () => (
    <Piece x={52} y={224} w={120} h={70}>
      <Path d={`M${BOW.x - 43} ${BOW.y} A43 43 0 0 1 ${BOW.x + 43} ${BOW.y}`} stroke="#fff" strokeWidth={25} strokeLinecap="round" fill="none" />
      {Array.from({ length: BOW_PARTS }, (_, i) => {
        const [a, b] = [onBow(i / BOW_PARTS), onBow(Math.min(1, (i + 1.15) / BOW_PARTS))];
        return <Path key={i} d={`M${a.x} ${a.y} A43 43 0 0 1 ${b.x} ${b.y}`} stroke={hue((i + 0.5) / BOW_PARTS)} strokeWidth={18} fill="none" />;
      })}
    </Piece>
  ),
};

const DOT = { x: 180, y: 76 };
const twinkle: Grip = {
  zones: ({ fractions: [air = 0, , wide = 0] }, hand) => {
    const top = { x: 322, y: lerp(236, 124, air) };
    const rim = { x: 180 + lerp(9, 31, wide) + 16, y: 76 };
    return [
      {
        id: "shake", sliders: [1], at: { x: 66, y: 184 }, sign: "x", demo: wipeAir,
        say: t("Shake the air, big or small", "Lắc không khí, mạnh hoặc nhẹ"),
        hit: (p) => p.x < 270 && p.y > 136 && p.y < 262,
        grab: (from) => {
          const swing = swings(from.x, (width) => hand.set(1, width / 13));
          return { move: (p) => swing(p.x) };
        },
      },
      {
        id: "air", sliders: [0], at: top, sign: "y", demo: [by(top, 0, air > 0.5 ? 60 : -60)],
        say: t("Pull up more air, or push it down", "Kéo lên cho nhiều không khí hơn"),
        hit: (p) => p.x > 278 && p.y > 96, grab: carry(hand, 0, UP, 11.2),
      },
      {
        id: "dot", sliders: [2], at: rim, sign: "x", demo: [by(rim, 60, 0)],
        say: t("Pull the star into a planet", "Kéo ngôi sao to như hành tinh"),
        hit: (p) => near(p, DOT, 58), grab: stretch(hand, 2, DOT, 3.4),
      },
    ];
  },
};
const wipeAir: readonly Point[] = [150, 40, 150, 40, 66].map((x) => ({ x, y: 184 }));

const blackhole: Grip = {
  zones: ({ fractions: [far = 0] }, hand) => {
    const x = 203 + lerp(-8, 116, far);
    const clock = { x, y: 251 };
    return [
      {
        id: "ship", sliders: [0], at: { x, y: 204 }, sign: "x", demo: [{ x: far > 0.4 ? 200 : 300, y: 204 }],
        say: t("Steer the ship close to the black hole", "Lái con tàu đến gần hố đen"),
        hit: (p) => Math.abs(p.x - x) < 42 && p.y > 120 && p.y < 226, grab: carry(hand, 0, RIGHT, 124 / 39),
      },
      {
        id: "clock", sliders: [1], at: { x: x - 24, y: 251 }, sign: "spin", demo: circle(clock, 24).slice(1),
        say: t("Wind the ship's clock for a longer stay", "Vặn đồng hồ trên tàu để ở lại lâu hơn"),
        hit: (p) => near(p, clock, 42), grab: spin(hand, 1, clock, 30),
      },
    ];
  },
};

const memory: Grip = {
  zones: ({ values: [, times = 1], fractions: [days = 0, , gap = 0] }, hand) => {
    const last = 30 + (times - 1) * lerp(13, 27, gap);
    const today = last + lerp(24, 330 - last, days);
    const [star, cat] = [{ x: last, y: 284 }, { x: today, y: 284 }];
    const ground = (p: Point) => p.y > 238;
    const path = { x: 190, y: 209 };
    return [
      {
        id: "path", sliders: [1], at: path, sign: "x", demo: [by(path, 140, 0)],
        say: t("Trace the path, again and again", "Vuốt đường nối, nhiều lần nhé"),
        hit: (p) => p.x > 160 && p.y > 174 && p.y <= 238, grab: onward(RIGHT, 84, () => void hand.step(1, 1)),
      },
      {
        id: "cat", sliders: [0], at: cat, sign: "x", demo: [{ x: Math.min(330, today + 70), y: 284 }],
        say: t("Walk the cat through the days", "Dắt mèo đi qua nhiều ngày"),
        hit: (p) => ground(p) && Math.abs(p.x - today) < Math.min(40, Math.abs(p.x - last)), grab: carry(hand, 0, RIGHT, (306 - last) / 29),
      },
      {
        id: "star", sliders: [2, 1], at: star, sign: "x", demo: [by(star, 40, 0)],
        say: t("Slide: longer rests. Flick up: fewer", "Kéo: nghỉ lâu hơn. Hất lên: bớt lần"),
        hit: (p) => ground(p) && p.x < last + 34,
        grab: (from) => {
          const slide = carry(hand, 2, RIGHT, 4)(from);
          let way: "slide" | "flick" | null = null;
          let up = 0;
          return {
            move: (p) => {
              up = from.y - p.y;
              if (!way && Math.max(Math.abs(p.x - from.x), up) > 5) way = up > Math.abs(p.x - from.x) ? "flick" : "slide";
              if (way === "slide") slide.move?.(p);
            },
            end: () => void (way === "flick" && up > 24 && hand.step(1, -1)),
          };
        },
      },
    ];
  },
};

export const BEYOND: Partial<Record<TuneScene, Grip>> = { eye, wing, rings, storm, sky, twinkle, blackhole, memory };
