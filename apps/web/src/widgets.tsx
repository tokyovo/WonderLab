import { useState } from "react";
import type { Locale, WidgetId } from "@wonderlab/shared";

const COPY = {
  en: {
    sky: "Noon to sunset scattering",
    skyHint: "Move the sun down. The light path through air grows, blue scatters away, and the beam warms.",
    rocket: "Thrust versus mass",
    rocketHint: "Raise thrust or lower mass. The rocket climbs when thrust beats weight.",
    moon: "Moon phase and tide",
    moonHint: "Turn the dial. Full and new moon line up with the Sun and make stronger spring tides.",
    quake: "Plate stress and slip",
    quakeHint: "Push until stress beats friction. The plates stick, then slip.",
    climb: "Climbing",
    tooHeavy: "Too heavy to climb",
    spring: "Spring tide",
    neap: "Neap tide",
    stuck: "Stuck",
    slipped: "Slipped",
  },
  vi: {
    sky: "Tán xạ từ trưa đến hoàng hôn",
    skyHint: "Hạ mặt trời xuống. Đường sáng xuyên không khí dài ra, ánh xanh tán xạ mất, chùm sáng ấm dần.",
    rocket: "Lực đẩy so với khối lượng",
    rocketHint: "Tăng lực đẩy hoặc giảm khối lượng. Tên lửa leo khi lực đẩy thắng trọng lượng.",
    moon: "Pha trăng và thủy triều",
    moonHint: "Xoay mặt số. Rằm và sóc thẳng hàng với Mặt Trời và tạo triều cường.",
    quake: "Ứng suất mảng và cú trượt",
    quakeHint: "Đẩy đến khi ứng suất thắng ma sát. Các mảng dính rồi trượt.",
    climb: "Đang leo",
    tooHeavy: "Quá nặng để leo",
    spring: "Triều cường",
    neap: "Triều kém",
    stuck: "Đang kẹt",
    slipped: "Đã trượt",
  },
} as const;

export function TopicWidget({
  widgetId,
  locale,
}: {
  widgetId: WidgetId;
  locale: Locale;
}) {
  switch (widgetId) {
    case "sky-scattering":
      return <SkyWidget locale={locale} />;
    case "rocket-thrust":
      return <RocketWidget locale={locale} />;
    case "moon-tides":
      return <MoonWidget locale={locale} />;
    case "plate-stress":
      return <QuakeWidget locale={locale} />;
    default: {
      const exhaustive: never = widgetId;
      return exhaustive;
    }
  }
}

function SkyWidget({ locale }: { locale: Locale }) {
  const [angle, setAngle] = useState(80);
  const t = COPY[locale];
  const sunset = angle < 25;
  const sky = sunset ? "#E07A5F" : angle < 50 ? "#7EB6E8" : "#4F9BE0";
  const sunY = 150 - angle * 1.2;
  return (
    <section className="widget" data-widget="sky-scattering">
      <h2>{t.sky}</h2>
      <p>{t.skyHint}</p>
      <svg viewBox="0 0 320 180" role="img" aria-label={t.sky}>
        <rect width="320" height="180" fill={sky} />
        <circle cx={40 + angle * 2.2} cy={sunY} r="16" fill="#F6C453" />
        <path d="M0 140 H320" stroke="#1F4E79" strokeWidth="8" />
        <path
          d={`M${40 + angle * 2.2} ${sunY} L40 140`}
          stroke={sunset ? "#F4A261" : "#F6F0E6"}
          strokeWidth="3"
        />
      </svg>
      <label>
        <span className="sr-only">{t.sky}</span>
        <input
          type="range"
          min={5}
          max={90}
          value={angle}
          onChange={(event) => setAngle(Number(event.target.value))}
        />
      </label>
    </section>
  );
}

function RocketWidget({ locale }: { locale: Locale }) {
  const [thrust, setThrust] = useState(60);
  const [mass, setMass] = useState(40);
  const t = COPY[locale];
  const weight = mass * 1.2;
  const climbs = thrust > weight;
  const lift = climbs ? Math.min(70, (thrust - weight) * 1.4) : 0;
  return (
    <section className="widget" data-widget="rocket-thrust">
      <h2>{t.rocket}</h2>
      <p>{t.rocketHint}</p>
      <svg viewBox="0 0 320 180" role="img" aria-label={t.rocket}>
        <rect width="320" height="180" fill="#0E1A2B" />
        <polygon
          points={`160,${120 - lift} 178,${160 - lift} 142,${160 - lift}`}
          fill="#F4F1EA"
        />
        <text x="16" y="28" fill="#F6F0E6">
          {climbs ? t.climb : t.tooHeavy}
        </text>
      </svg>
      <label>
        Thrust
        <input
          type="range"
          min={10}
          max={100}
          value={thrust}
          onChange={(event) => setThrust(Number(event.target.value))}
        />
      </label>
      <label>
        Mass
        <input
          type="range"
          min={10}
          max={100}
          value={mass}
          onChange={(event) => setMass(Number(event.target.value))}
        />
      </label>
    </section>
  );
}

function MoonWidget({ locale }: { locale: Locale }) {
  const [phase, setPhase] = useState(0);
  const t = COPY[locale];
  const spring = phase < 20 || phase > 160;
  const tide = spring ? 28 : 14;
  return (
    <section className="widget" data-widget="moon-tides">
      <h2>{t.moon}</h2>
      <p>{t.moonHint}</p>
      <svg viewBox="0 0 320 180" role="img" aria-label={t.moon}>
        <rect width="320" height="180" fill="#1D3557" />
        <circle cx="160" cy="70" r="28" fill="#F4E1C1" />
        <circle cx={160 + Math.cos((phase * Math.PI) / 180) * 18} cy="70" r="28" fill="#1D3557" />
        <ellipse cx="160" cy={150 - tide / 4} rx={90 + tide} ry={tide} fill="#4F9BE0" />
        <text x="16" y="28" fill="#F6F0E6">
          {spring ? t.spring : t.neap}
        </text>
      </svg>
      <label>
        <span className="sr-only">{t.moon}</span>
        <input
          type="range"
          min={0}
          max={180}
          value={phase}
          onChange={(event) => setPhase(Number(event.target.value))}
        />
      </label>
    </section>
  );
}

function QuakeWidget({ locale }: { locale: Locale }) {
  const [stress, setStress] = useState(20);
  const t = COPY[locale];
  const slipped = stress > 70;
  return (
    <section className="widget" data-widget="plate-stress">
      <h2>{t.quake}</h2>
      <p>{t.quakeHint}</p>
      <svg viewBox="0 0 320 180" role="img" aria-label={t.quake}>
        <rect width="320" height="180" fill="#C9844A" />
        <rect x={slipped ? 28 : 20} y="70" width="120" height="40" fill="#6B4F3A" />
        <rect x={slipped ? 176 : 160} y="70" width="120" height="40" fill="#3D2914" />
        <text x="16" y="28" fill="#241C15">
          {slipped ? t.slipped : t.stuck}
        </text>
      </svg>
      <label>
        <span className="sr-only">{t.quake}</span>
        <input
          type="range"
          min={0}
          max={100}
          value={stress}
          onChange={(event) => setStress(Number(event.target.value))}
        />
      </label>
    </section>
  );
}
