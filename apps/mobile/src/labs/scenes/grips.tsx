// What there is to grab in each scene. Places are in scene units and match the
// drawings, so a change to a drawing changes its numbers here too.
import { t, type TuneScene } from "@wonderlab/shared";
import { Circle, Ellipse, G, Path, Rect } from "react-native-svg";
import { clamp, Layer } from "../kit.tsx";
import { interpolate, useLoop, useSpring } from "../motion.ts";
import { bearing, carry, rub, spin, stretch, swings, tempo, type Point } from "./gestures.ts";
import type { Grip, Hand } from "./hands.tsx";
import { GECKO, lerp, MUSCLE_HAND, Piece, Stream } from "./paint.tsx";

const [UP, DOWN, LEFT, RIGHT] = [{ x: 0, y: -1 }, { x: 0, y: 1 }, { x: -1, y: 0 }, { x: 1, y: 0 }];
const near = (p: Point, at: Point, reach: number) => Math.hypot(p.x - at.x, p.y - at.y) <= reach;
const by = (at: Point, x: number, y: number): Point => ({ x: at.x + x, y: at.y + y });
// Around `at` once, for the hint.
const circle = (centre: Point, r: number): readonly Point[] => [0, 60, 120, 180, 240, 300, 360].map((d) => ({ x: centre.x + r * Math.cos((d * Math.PI) / 180), y: centre.y + r * Math.sin((d * Math.PI) / 180) }));
const bit = (p: Point, from: Point) => Math.hypot(p.x - from.x, p.y - from.y);

// Peeling a foot: it stretches like gum, then lets go with a snap.
const PEEL = 46;
const gecko: Grip = {
  zones: ({ values, touching: { order }, low }, hand) => {
    const feet = values[0] ?? 1;
    return [
      ...order.map((foot, rank) => {
        const on = rank < feet;
        const at = GECKO.foot(foot, on);
        const out = at.x > GECKO.x ? 1 : -1;
        return {
          id: `foot-${foot}`, sliders: [0], at: by(at, out * 6, 0), loose: true, sign: on ? ("any" as const) : ("plus" as const),
          demo: [by(at, out * 44, -8)],
          say: t("Pull a foot off the wall. Tap it to stick again", "Kéo chân rời tường, chạm để bám lại"),
          hit: (p: Point) => near(p, at, 38) || (low && near(p, by(at, 0, 26), 38)),
          grab: (from: Point) => {
            let done = false;
            return {
              move: (p: Point) => {
                if (done) return;
                hand.tug(p.x - from.x, p.y - from.y);
                if (!on || feet < 2 || bit(p, from) < PEEL) return;
                done = true;
                hand.reorder([...order.filter((one) => one !== foot), foot]);
                hand.step(0, -1);
                hand.letGo();
              },
              end: () => {
                hand.letGo();
                if (on) return;
                hand.reorder([...order.slice(0, feet), foot, ...order.slice(feet).filter((one) => one !== foot)]);
                hand.step(0, 1);
              },
            };
          },
        };
      }),
      {
        id: "hairs", sliders: [1], at: { x: 326, y: 166 }, sign: "y", demo: [{ x: 326, y: 226 }],
        say: t("Stroke down here to press more hairs on", "Vuốt xuống ở đây để thêm nhiều lông bám"),
        hit: (p) => near(p, { x: 292, y: 200 }, 62), grab: rub(hand, 1, DOWN, 9),
      },
    ];
  },
};

const muscle: Grip = {
  zones: ({ fractions: [teams = 0, fat = 0] }, hand) => {
    const y = MUSCLE_HAND(teams);
    return [
      {
        id: "lift", sliders: [0], at: { x: 102, y: y - 8 }, sign: "y", demo: [{ x: 102, y: y - 64 }],
        say: t("Lift the load up high!", "Nâng đồ lên thật cao nào!"),
        hit: (p) => Math.abs(p.x - 102) < 72 && p.y > y - 76 && p.y < y + 30, grab: carry(hand, 0, UP, 7),
      },
      {
        id: "fiber", sliders: [1], at: { x: 282 + lerp(22, 50, fat), y: 148 }, sign: "x", demo: [{ x: 340, y: 148 }],
        say: t("Pull outward for thicker fibers", "Kéo ra ngoài để sợi cơ to hơn"),
        hit: (p) => near(p, { x: 282, y: 148 }, 72), grab: stretch(hand, 1, { x: 282, y: 148 }, 9),
      },
    ];
  },
};

const bridge: Grip = {
  zones: ({ fractions: [gap = 0, thick = 0] }, hand) => {
    const half = lerp(62, 132, gap);
    const pier = (side: 1 | -1) => ({
      id: `pier-${side}`, sliders: [0], at: { x: 180 + side * (half + 16), y: 238 }, sign: "x" as const, demo: [{ x: 180 + side * (half + 46), y: 238 }],
      say: t("Pull the stone piers apart", "Kéo hai trụ đá ra xa nhau"),
      hit: (p: Point) => Math.abs(p.x - 180 - side * (half + 16)) < 38 && p.y > 200, grab: carry(hand, 0, side === 1 ? RIGHT : LEFT, 8.75),
    });
    const plank = { x: 180 - half - 18, y: 178 + lerp(0, 12, thick) };
    return [
      pier(1), pier(-1),
      {
        id: "plank", sliders: [1], at: plank, sign: "y", demo: [by(plank, 0, 50)],
        say: t("Pull down for a thicker plank", "Kéo xuống để tấm ván dày hơn"),
        hit: (p) => p.y > 140 && p.y <= 200 && Math.abs(p.x - 180) > half - 10, grab: carry(hand, 1, DOWN, 8),
      },
      {
        id: "friends", sliders: [2], at: { x: 180, y: 104 }, sign: "plus", demo: [{ x: 180, y: 104 }],
        say: t("Tap to add a friend, flick up to send one off", "Chạm để thêm bạn, hất lên để bớt bạn"),
        hit: (p) => p.y > 80 && p.y < 200 && Math.abs(p.x - 180) < Math.max(50, half - 8),
        grab: (from) => {
          let up = 0;
          return { move: (p) => void (up = from.y - p.y), end: () => void (up > 26 ? hand.step(2, -1) : Math.abs(up) < 14 && hand.step(2, 1)) };
        },
      },
    ];
  },
};

const FIELD = { x: 173, y: 222 };
const terraces: Grip = {
  zones: ({ fractions: [flow = 0, , gap = 0] }, hand) => {
    const board = { x: 318, y: lerp(222, 196, gap) };
    return [
      {
        id: "stir", sliders: [1], at: { x: FIELD.x + 74, y: FIELD.y }, sign: "spin", demo: circle(FIELD, 74).slice(1),
        say: t("Stir the mud round and round", "Quấy bùn vòng vòng nào"),
        hit: (p) => p.x > 88 && p.x < 280 && p.y > 172 && p.y < 278, grab: spin(hand, 1, FIELD, 110),
      },
      {
        id: "stream", sliders: [0], at: { x: 34, y: lerp(196, 250, flow) }, sign: "y", demo: [{ x: 34, y: lerp(196, 250, flow) + 40 }],
        say: t("Pull down for more water", "Kéo xuống để nước chảy nhiều hơn"),
        hit: (p) => p.x <= 88 && p.y > 146 && p.y < 284, grab: carry(hand, 0, DOWN, 9),
      },
      {
        id: "gate", sliders: [2], at: by(board, 0, 4), sign: "y", demo: [by(board, 0, -36)],
        say: t("Lift the gate to let water out", "Nhấc tấm chắn lên để nước chảy ra"),
        hit: (p) => p.x >= 280 && p.y > 176 && p.y < 284, grab: carry(hand, 2, UP, 13),
      },
    ];
  },
  Extra: function Gate({ fractions: [, , gap = 0], still }) {
    const dy = useSpring(lerp(0, -26, gap), still);
    return <Piece x={296} y={176} w={44} h={70} dy={dy}><Rect x={300} y={204} width={36} height={36} rx={4} fill="#C98B5E" stroke="#5A3520" strokeWidth={3} /><Path d="M300 216 h36 M300 228 h36" stroke="#8C5937" strokeWidth={2.5} /></Piece>;
  },
};

const HEART = { x: 128, y: 170 };
// One rhythm for the lab on screen. A long pause starts a new one.
const rhythm = tempo();
const heart: Grip = {
  zones: ({ fractions: [, fill = 0] }, hand) => [
    {
      id: "beat", sliders: [0], at: { x: 128, y: 218 }, sign: "tap", demo: [{ x: 128, y: 218 }],
      say: t("Tap, tap, tap the heart to set its beat", "Chạm đều vào tim để tim đập theo nhịp"),
      hit: (p) => near(p, HEART, 54),
      grab: () => {
        const beats = rhythm(Date.now());
        if (beats !== null) hand.set(0, beats);
        hand.tug(1, 0);
        return { end: hand.letGo };
      },
    },
    {
      id: "fill", sliders: [1], at: { x: 128 + lerp(60, 88, fill), y: 190 }, sign: "any", demo: [{ x: 236, y: 206 }],
      say: t("Pull outward to fill the heart with more blood", "Kéo ra để tim chứa thêm máu"),
      hit: (p) => near(p, HEART, 122) && p.y > 84, grab: stretch(hand, 1, HEART, 8),
    },
  ],
};

const DIAL = { x: 180, y: 266 };
const joint: Grip = {
  zones: ({ fractions: [pull = 0] }, hand) => {
    const bone = (side: 1 | -1) => ({
      id: `bone-${side}`, sliders: [0], at: { x: 180 + side * (112 + pull * 22), y: 152 }, sign: "x" as const, demo: [{ x: 180 + side * 164, y: 152 }],
      say: t("Pull the bones apart and hold!", "Kéo hai xương ra xa và giữ nhé!"),
      hit: (p: Point) => (p.x - 180) * side > 14 && p.y > 104 && p.y < 206,
      // Fluid clings and tugs back, so the pull is lost soon after the finger lifts.
      grab: (from: Point) => {
        const drag = carry(hand, 0, side === 1 ? RIGHT : LEFT, 10)(from);
        return {
          move: (p: Point) => {
            drag.move?.(p);
            hand.tug(clamp((p.x - from.x) * side, 0, 110), 0);
          },
          end: () => {
            hand.letGo();
            const reached = hand.get(0);
            hand.later(1300, () => void (hand.get(0) === reached && hand.set(0, 1)));
          },
        };
      },
    });
    return [
      bone(1), bone(-1),
      {
        id: "clock", sliders: [1], at: { x: 228, y: 262 }, sign: "spin", demo: circle(DIAL, 48).slice(1),
        say: t("Turn the clock to change the wait", "Xoay đồng hồ để đổi thời gian chờ"),
        hit: (p) => near(p, DIAL, 62), grab: spin(hand, 1, DIAL, 18),
      },
    ];
  },
  Extra: function Dial({ values: [, minutes = 0], still }) {
    const turn = useSpring(minutes * 18, still, { friction: 9 });
    return (
      <>
        <Piece x={150} y={236} w={60} h={60}><Circle cx={DIAL.x} cy={DIAL.y} r={27} fill="#fff" stroke="#33415E" strokeWidth={4} /><Path d="M180 244 v6 M180 282 v6 M158 266 h6 M196 266 h6" stroke="#33415E" strokeWidth={3} strokeLinecap="round" /></Piece>
        <Piece x={150} y={236} w={60} h={60} pivot={[DIAL.x, DIAL.y]} rotate={turn}><Path d="M180 270 V249" stroke="#E5383B" strokeWidth={5} strokeLinecap="round" /><Circle cx={DIAL.x} cy={DIAL.y} r={5} fill="#E5383B" /></Piece>
      </>
    );
  },
};

const REAR = { x: 44, y: 212 };
const puppet: Grip = {
  zones: ({ fractions: [, pole = 0, space = 0] }, hand) => {
    const front = { x: REAR.x + lerp(20, 78, space), y: REAR.y };
    const doll = { x: REAR.x + lerp(150, 232, pole), y: 164 };
    return [
      {
        id: "shake", sliders: [0, 2], at: front, loose: true, sign: "any", demo: [by(front, 0, -34), by(front, 0, 30), by(front, 0, -34), by(front, 0, 30)],
        say: t("Shake this hand up and down, or slide it", "Lắc tay này lên xuống, hoặc trượt ngang"),
        hit: (p) => near(p, front, 44),
        grab: (from) => {
          let way: "shake" | "slide" | null = null;
          // 11 units of swing are 5 cm of the hand.
          const swing = swings(from.y, (width) => hand.set(0, width / 2.2));
          const slide = carry(hand, 2, RIGHT, 6.4)(from);
          return {
            move: (p) => {
              const [dx, dy] = [p.x - from.x, p.y - from.y];
              if (!way && Math.max(Math.abs(dx), Math.abs(dy)) > 5) way = Math.abs(dy) > Math.abs(dx) ? "shake" : "slide";
              if (way === "slide") slide.move?.(p);
              if (way !== "shake") return;
              swing(p.y);
              hand.tug(0, clamp(dy, -60, 60));
            },
            end: hand.letGo,
          };
        },
      },
      {
        id: "doll", sliders: [1], at: { x: doll.x, y: 196 }, sign: "x", demo: [{ x: doll.x + 40, y: 196 }],
        say: t("Pull the puppet to make the pole longer", "Kéo con rối để cây sào dài ra"),
        hit: (p) => Math.abs(p.x - doll.x) < 48 && p.y > 96 && p.y < 230, grab: carry(hand, 1, RIGHT, 20.5),
      },
    ];
  },
};

const pebbles = "M-14 6 l5 -9 l9 -1 l4 7 l-5 7 l-10 0 Z M4 8 l3 -8 l8 0 l4 7 l-5 6 Z M-3 -7 l4 -8 l8 1 l2 7 l-6 4 Z";
const Pebbles = ({ at, less }: { at: Point; less?: boolean }) => (
  <Piece x={at.x - 30} y={at.y - 30} w={60} h={60}>
    <G transform={`translate(${at.x} ${at.y - 6}) scale(1.35)`}><Path d={pebbles} fill={less ? "none" : "#B98B7F"} stroke={less ? "#F0D3C6" : "#3D2A33"} strokeWidth={2} strokeLinejoin="round" {...(less ? { strokeDasharray: "3 3" } : {})} /></G>
  </Piece>
);
// Held down, a heap adds one stop after another.
const heap = (hand: Hand, id: string, slider: number, more: boolean, at: Point, ms: number, say: ReturnType<typeof t>) => ({
  id, quiet: !more, sliders: [slider], at: by(at, 0, 24), sign: more ? ("plus" as const) : ("minus" as const), demo: [by(at, 0, 24)], say,
  hit: (p: Point) => near(p, by(at, 0, 10), 44), grab: () => hand.keep(ms, () => void hand.step(slider, more ? 1 : -1)),
});

const ROCK = { x: 128, y: 156 };
// Back along the trail, away from the ground.
const BACK = { x: Math.cos((38 * Math.PI) / 180), y: -Math.sin((38 * Math.PI) / 180) };
const DRAW = 116;
const [MORE_ROCK, LESS_ROCK] = [{ x: 46, y: 232 }, { x: 318, y: 184 }];
const meteor: Grip = {
  zones: (_, hand) => [
    {
      id: "throw", sliders: [1], at: ROCK, loose: true, sign: "aim", demo: [by(ROCK, BACK.x * 90, BACK.y * 90), by(ROCK, BACK.x * 90, BACK.y * 90), ROCK],
      say: t("Pull the rock back, then let it fly!", "Kéo hòn đá ra sau rồi thả cho bay!"),
      hit: (p) => near(p, ROCK, 48),
      grab: (from) => {
        let speed: number | null = null;
        return {
          move: (p) => {
            const back = clamp((p.x - from.x) * BACK.x + (p.y - from.y) * BACK.y, 0, DRAW);
            hand.tug(BACK.x * back, BACK.y * back);
            const next = back < 10 ? null : 12 + 4 * Math.round(((back - 10) / (DRAW - 10)) * 15);
            if (next !== speed) hand.aim(next);
            speed = next;
          },
          end: () => {
            hand.letGo();
            if (speed !== null) hand.set(1, speed);
          },
        };
      },
    },
    heap(hand, "grow", 0, true, MORE_ROCK, 170, t("Hold to make the rock bigger", "Giữ để hòn đá to lên")),
    heap(hand, "chip", 0, false, LESS_ROCK, 170, t("Hold to chip bits off the rock", "Giữ để hòn đá nhỏ lại")),
  ],
  Extra: function Sling({ touching: { tug, held } }) {
    return (
      <>
        <Layer x={ROCK.x} y={ROCK.y} w={0.01} h={0.01} rotate={-38} opacity={held === "throw" ? 1 : 0}>
          <Piece x={0} y={-24} w={100} h={48} pivot={[0, 0]} scaleX={interpolate(tug.x, [0, 100 * BACK.x], [0.001, 1])}><Path d="M0 -20 L98 -3 M0 20 L98 3" stroke="#FFD166" strokeWidth={5} strokeLinecap="round" /></Piece>
        </Layer>
        <Pebbles at={MORE_ROCK} /><Pebbles at={LESS_ROCK} less />
      </>
    );
  },
};

const SPARE = { x: 46, y: 232 };
const magnet: Grip = {
  zones: ({ fractions: [, far = 0] }, hand) => {
    const lift = lerp(-4, -86, far);
    return [
      {
        id: "carry", sliders: [1], at: { x: 180, y: 192 + lift }, sign: "y", demo: [{ x: 180, y: 192 + lift + 50 }],
        say: t("Carry the magnet down to the clips", "Đưa nam châm xuống gần kẹp giấy"),
        hit: (p) => Math.abs(p.x - 180) < 66 && p.y > 106 + lift && p.y < 256 + lift, grab: carry(hand, 1, UP, 82 / 9),
      },
      {
        id: "stack", sliders: [0], at: by(SPARE, 0, 32), sign: "tap", demo: [by(SPARE, 0, 32)],
        say: t("Tap to add a magnet. After 5 you start at 1", "Chạm để thêm nam châm. Đủ 5 thì về lại 1"),
        hit: (p) => near(p, by(SPARE, 0, 4), 50), grab: () => ({ end: () => void (hand.step(0, 1) === 0 && hand.set(0, 1)) }),
      },
    ];
  },
  Extra: ({ values: [strong = 1] }) => (
    <Piece x={6} y={166} w={84} h={92}>
      {Array.from({ length: 5 }, (_, i) => (
        <Path key={i} transform={`translate(${46 + (i - 2) * 2} ${242 - i * 14})`} d="M-22 6 V-2 Q0 -18 22 -2 V6 H12 V3 Q0 -6 -12 3 V6 Z" fill={i < strong ? "#E5383B" : "#fff"} fillOpacity={i < strong ? 1 : 0.35} stroke="#7D1A22" strokeWidth={2} strokeLinejoin="round" {...(i < strong ? {} : { strokeDasharray: "3 3" })} />
      ))}
    </Piece>
  ),
};

const FURRY = { x: 180, y: 176 };
const hair: Grip = {
  zones: ({ fractions: [long = 0] }, hand) => {
    const tip = 78 + lerp(4, 58, long);
    return [
      {
        id: "stroke", sliders: [1], at: { x: 180, y: 220 }, sign: "y", demo: [{ x: 180, y: 140 }],
        say: t("Stroke the fur upward, the wrong way", "Vuốt ngược lên để lông dựng đứng"),
        hit: (p) => near(p, FURRY, 60), grab: rub(hand, 1, UP, 13),
      },
      {
        id: "long", sliders: [0], at: { x: 180 + tip * 0.8, y: 176 - tip * 0.6 }, sign: "any", demo: [{ x: 180 + (tip + 30) * 0.8, y: 176 - (tip + 30) * 0.6 }],
        say: t("Pull the fur to make it longer", "Kéo lông ra cho dài hơn"),
        hit: (p) => near(p, FURRY, 152) && p.y > 30, grab: stretch(hand, 0, FURRY, 2.4),
      },
    ];
  },
};

const COMB = { x: 150, y: 158 };
// The flower stands this far from the dancer for each length of dance.
const reachOf = (seconds: number) => 34 + seconds * 18;
const bee: Grip = {
  zones: ({ values: [seconds = 1, turn = 0] }, hand) => {
    const place = (length: number, degrees: number) => by(COMB, Math.sin((degrees * Math.PI) / 180) * length, -Math.cos((degrees * Math.PI) / 180) * length);
    const at = place(reachOf(seconds), turn);
    return [
      {
        id: "aim", sliders: [0, 1], at, sign: "any", demo: [0.4, 0.7, 1].map((s) => place(lerp(reachOf(seconds), 100, s), turn + 80 * s)),
        say: t("Drag the flower to show the bees the way", "Kéo bông hoa để chỉ đường cho ong"),
        hit: (p) => near(p, at, 44),
        grab: (from) => ({
          move: (p) => {
            const tip = by(at, p.x - from.x, p.y - from.y);
            const length = bit(tip, COMB);
            hand.setAll([(length - 34) / 18, length < 12 ? hand.get(1) : bearing(COMB, tip)]);
          },
        }),
      },
    ];
  },
  Extra: function Flower({ values: [seconds = 1, turn = 0], still }) {
    const angle = useSpring(turn, still, { friction: 9 });
    const far = useSpring(-reachOf(seconds), still, { friction: 9 });
    return (
      <Layer x={COMB.x} y={COMB.y} w={0.01} h={0.01} rotate={angle}>
        <Layer x={0} y={0} w={0.01} h={0.01} dy={far}>
          <Piece x={-32} y={-32} w={64} h={64}>{[0, 60, 120, 180, 240, 300].map((d) => <Ellipse key={d} transform={`rotate(${d})`} cy={-19} rx={9} ry={12} fill="#F25C8A" stroke="#A62B5B" strokeWidth={2} />)}</Piece>
        </Layer>
      </Layer>
    );
  },
};

const [POUR, SCOOP] = [{ x: 38, y: 128 }, { x: 322, y: 128 }];
const planet: Grip = {
  zones: ({ fractions: [, wide = 0] }, hand) => {
    const r = lerp(46, 250, wide ** 0.8);
    const rim = clamp(r * 0.86, 44, 142);
    const side = (way: 1 | -1) => ({
      id: `rim-${way}`, sliders: [1], at: { x: 180 + way * rim, y: 266 }, sign: "x" as const, demo: [{ x: 180 + way * Math.max(20, rim - 40), y: 266 }],
      say: t("Squeeze the planet from its side", "Bóp hành tinh từ bên cạnh"),
      hit: (p: Point) => (p.x - 180) * way > 8 && Math.abs(p.x - 180) < rim + 40 && p.y > 224,
      grab: (from: Point) => stretch(hand, 1, { x: 180, y: from.y }, 7.5)({ x: from.x, y: from.y }),
    });
    return [
      side(1), side(-1),
      heap(hand, "pour", 0, true, POUR, 140, t("Hold to pour in more rock", "Giữ để đổ thêm đá vào")),
      heap(hand, "scoop", 0, false, SCOOP, 140, t("Hold to scoop rock out", "Giữ để xúc bớt đá ra")),
    ];
  },
  Extra: function Rocks({ touching: { held }, still }) {
    const fall = useLoop(!still && (held === "pour" || held === "scoop"), 700);
    const [a, b] = held === "pour" ? [POUR, { x: 176, y: 240 }] : [{ x: 184, y: 240 }, SCOOP];
    return (
      <>
        <Pebbles at={POUR} /><Pebbles at={SCOOP} less />
        {held === "pour" || held === "scoop" ? <Stream key={held} loop={fall} count={5} w={16} h={16} from={(i) => [a.x + i * 3, a.y]} to={(i) => [b.x + i * 3, b.y]}>{() => <Path d="M-6 3 L-3 -6 L5 -5 L7 3 L0 7 Z" fill="#B98B7F" stroke="#3D2A33" strokeWidth={1.5} />}</Stream> : null}
      </>
    );
  },
};

const mountain: Grip = {
  zones: ({ fractions: [push = 0, wear = 0] }, hand) => {
    const land = (side: 1 | -1) => ({
      id: `land-${side}`, sliders: [0], at: { x: 180 + side * lerp(136, 84, push), y: 268 }, sign: "x" as const, demo: [{ x: 180 + side * 40, y: 268 }],
      say: t("Push the two lands together", "Đẩy hai vùng đất vào nhau"),
      hit: (p: Point) => (p.x - 180) * side > 10 && p.y > 232, grab: carry(hand, 0, side === 1 ? LEFT : RIGHT, 9),
    });
    const cloud = { x: 106 + lerp(-40, 64, wear), y: 82 };
    return [
      land(-1), land(1),
      {
        id: "cloud", sliders: [1], at: cloud, sign: "x", demo: [by(cloud, 50, 0)],
        say: t("Drag the rain cloud over the mountain", "Kéo đám mây mưa đến trên đỉnh núi"),
        hit: (p) => near(p, by(cloud, 0, -10), 52), grab: carry(hand, 1, RIGHT, 10.4),
      },
    ];
  },
};

// A place on the ramp, `along` it and `up` from it.
const onRamp = (slope: number, along: number, up: number): Point => {
  const a = (lerp(3, 21, slope) * Math.PI) / 180;
  return { x: 18 + along * Math.cos(a) - up * Math.sin(a), y: 262 - along * Math.sin(a) - up * Math.cos(a) };
};
const SUN = { x: 300, y: 74 };
const pyramid: Grip = {
  zones: ({ fractions: [slope = 0] }, hand) => {
    const [jar, end] = [onRamp(slope, 96, 78), onRamp(slope, 306, -22)];
    return [
      {
        id: "jar", sliders: [1], at: by(jar, 26, 0), sign: "pour", demo: [by(jar, 26, 0)],
        say: t("Hold the jar to wet the sand", "Giữ bình nước để tưới ướt cát"),
        hit: (p) => near(p, jar, 50), grab: () => hand.keep(420, () => void hand.step(1, 1)),
      },
      {
        id: "ramp", sliders: [0], at: end, sign: "y", demo: [by(end, 0, 44)],
        say: t("Tilt the ramp up or down", "Nâng hoặc hạ con dốc"),
        hit: (p) => p.x > 200 && Math.abs(p.y - end.y) < 48, grab: carry(hand, 0, UP, 13.5),
      },
      {
        id: "sun", quiet: true, sliders: [1], at: SUN, sign: "minus", demo: [SUN],
        say: t("Hold the sun to dry the sand", "Giữ mặt trời để cát khô lại"),
        hit: (p) => near(p, SUN, 44), grab: () => hand.keep(420, () => void hand.step(1, -1)),
      },
    ];
  },
};

const CLOUD = { x: 180, y: 140 };
const lightning: Grip = {
  zones: (_, hand) => [
    {
      id: "cloud", sliders: [1], at: CLOUD, loose: true, sign: "x", demo: [by(CLOUD, 40, 0), by(CLOUD, -40, 0), by(CLOUD, 40, 0), by(CLOUD, -40, 0)],
      say: t("Shake the cloud for more ice. Tap it for less", "Lắc mây để thêm băng, chạm để bớt"),
      hit: (p) => p.x > 24 && p.x < 336 && p.y > 40 && p.y < 160,
      grab: (from) => {
        let far = 0;
        const swing = swings(from.x, (width) => void (width > 14 && hand.step(1, 1)));
        return {
          move: (p) => {
            far = Math.max(far, bit(p, from));
            swing(p.x);
            hand.tug(clamp(p.x - from.x, -40, 40), 0);
          },
          end: () => {
            hand.letGo();
            if (far < 9) hand.step(1, -1);
          },
        };
      },
    },
    {
      id: "wind", sliders: [0], at: { x: 132, y: 226 }, sign: "y", demo: [{ x: 132, y: 170 }],
      say: t("Swipe up to blow, down to calm the wind", "Vuốt lên cho gió thổi, xuống cho gió lặng"),
      hit: (p) => p.x > 60 && p.x < 300 && p.y >= 160 && p.y < 262, grab: rub(hand, 0, UP, 15),
    },
  ],
};

export const GRIPS: Partial<Record<TuneScene, Grip>> = {
  gecko, muscle, bridge, terraces, heart, joint, puppet, meteor, magnet, hair, bee, planet, mountain, pyramid, lightning,
};
