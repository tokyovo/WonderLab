import type { Locale, WidgetId } from "@wonderlab/shared";
import { useState } from "react";
import { View, type AccessibilityActionEvent, type GestureResponderEvent } from "react-native";
import Svg, { Circle, Ellipse, Path, Polygon, Rect } from "react-native-svg";
import { useApp } from "./app-provider.tsx";
import { MIN_TOUCH, RADIUS, SPACE } from "./theme.ts";
import { Button, Card, Heading, Txt } from "./ui.tsx";
import {
  INITIAL_WIDGET_VALUES,
  WIDGET_COPY,
  WIDGET_SLIDERS,
  moonScene,
  quakeScene,
  rocketScene,
  skyScene,
  sliderFraction,
  sliderValueAt,
  sliderValueText,
  stepSlider,
  widgetStatus,
  widgetTitle,
  type SliderName,
  type SliderSpec,
  type WidgetValues,
} from "./widgets.ts";

// The interactive micro-widget for topics that set widgetId, ported from
// apps/web/src/widgets.tsx. Render it with key={topic.slug} so its sliders
// start from the web defaults on every topic.
export function TopicWidget({ widgetId }: { widgetId: WidgetId }) {
  const { locale } = useApp();
  const [values, setValues] = useState<WidgetValues>(INITIAL_WIDGET_VALUES);
  const { title, hint } = widgetTitle(widgetId, locale);
  const status = widgetStatus(widgetId, values, locale);
  const set = (name: SliderName, value: number) => setValues((current) => ({ ...current, [name]: value }));
  return (
    <Card testID="topic-widget">
      <View testID={`topic-widget-${widgetId}`} style={{ gap: SPACE.sm }}>
        <Heading size={18}>{title}</Heading>
        <Txt tone="muted">{hint}</Txt>
        <View
          accessible
          accessibilityRole="image"
          accessibilityLabel={`${title}. ${status}`}
          style={{ width: "100%", aspectRatio: 320 / 180, borderRadius: RADIUS.sm, overflow: "hidden" }}
        >
          <Scene widgetId={widgetId} values={values} />
        </View>
        <View accessibilityLiveRegion="polite">
          <Txt testID="widget-status" size={18} bold>
            {status}
          </Txt>
        </View>
        {WIDGET_SLIDERS[widgetId].map((spec) => (
          <WidgetSlider
            key={spec.name}
            spec={spec}
            value={values[spec.name]}
            locale={locale}
            onChange={(value) => set(spec.name, value)}
          />
        ))}
      </View>
    </Card>
  );
}

function Scene({ widgetId, values }: { widgetId: WidgetId; values: WidgetValues }) {
  const box = { width: "100%", height: "100%", viewBox: "0 0 320 180" } as const;
  switch (widgetId) {
    case "sky-scattering": {
      const s = skyScene(values.angle);
      return (
        <Svg {...box}>
          <Rect width="320" height="180" fill={s.sky} />
          <Circle cx={s.sunX} cy={s.sunY} r="16" fill="#F6C453" />
          <Path d="M0 140 H320" stroke="#1F4E79" strokeWidth="8" />
          <Path d={`M${s.sunX} ${s.sunY} L40 140`} stroke={s.beam} strokeWidth="3" />
        </Svg>
      );
    }
    case "rocket-thrust": {
      const { lift } = rocketScene(values.thrust, values.mass);
      return (
        <Svg {...box}>
          <Rect width="320" height="180" fill="#0E1A2B" />
          <Polygon points={`160,${120 - lift} 178,${160 - lift} 142,${160 - lift}`} fill="#F4F1EA" />
        </Svg>
      );
    }
    case "moon-tides": {
      const s = moonScene(values.phase);
      return (
        <Svg {...box}>
          <Rect width="320" height="180" fill="#1D3557" />
          <Circle cx="160" cy="70" r="28" fill="#F4E1C1" />
          <Circle cx={s.shadowX} cy="70" r="28" fill="#1D3557" />
          <Ellipse cx="160" cy={150 - s.tide / 4} rx={90 + s.tide} ry={s.tide} fill="#4F9BE0" />
        </Svg>
      );
    }
    case "plate-stress": {
      const s = quakeScene(values.stress);
      return (
        <Svg {...box}>
          <Rect width="320" height="180" fill="#C9844A" />
          <Rect x={s.leftX} y="70" width="120" height="40" fill="#6B4F3A" />
          <Rect x={s.rightX} y="70" width="120" height="40" fill="#3D2914" />
        </Svg>
      );
    }
    default: {
      const exhaustive: never = widgetId;
      return exhaustive;
    }
  }
}

// A native stand-in for <input type="range">: minus and plus buttons for big
// steps, and a track that follows a finger. The track is one "adjustable"
// element, so TalkBack announces its value and swipes up/down step it.
function WidgetSlider({
  spec,
  value,
  locale,
  onChange,
}: {
  spec: SliderSpec;
  value: number;
  locale: Locale;
  onChange: (value: number) => void;
}) {
  const { theme } = useApp();
  const { palette } = theme;
  const t = WIDGET_COPY[locale];
  const label = t[spec.label];
  const valueText = sliderValueText(spec, value);
  const fraction = sliderFraction(spec, value);

  // The track takes the touch responder itself; the rail and thumb inside it
  // ignore touches, so locationX is measured from the track's left edge.
  const [width, setWidth] = useState(0);
  const follow = (event: GestureResponderEvent) => onChange(sliderValueAt(spec, event.nativeEvent.locationX, width));

  function onAccessibilityAction(event: AccessibilityActionEvent) {
    if (event.nativeEvent.actionName === "increment") onChange(stepSlider(spec, value, 1, "fine"));
    if (event.nativeEvent.actionName === "decrement") onChange(stepSlider(spec, value, -1, "fine"));
  }

  const thumb = theme.size(26);
  return (
    <View style={{ gap: SPACE.xs }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", gap: SPACE.sm }}>
        <Txt bold>{label}</Txt>
        <Txt testID={`widget-value-${spec.name}`} tone="muted">
          {valueText}
        </Txt>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: SPACE.sm }}>
        <Button
          testID={`widget-slider-${spec.name}-minus`}
          label="−"
          accessibilityLabel={`${label}, ${t.decrease}`}
          disabled={value <= spec.min}
          onPress={() => onChange(stepSlider(spec, value, -1, "coarse"))}
          style={{ minWidth: MIN_TOUCH }}
        />
        <View
          testID={`widget-slider-${spec.name}`}
          accessible
          accessibilityRole="adjustable"
          accessibilityLabel={label}
          accessibilityValue={{ min: spec.min, max: spec.max, now: value, text: valueText }}
          accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
          onAccessibilityAction={onAccessibilityAction}
          onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
          onStartShouldSetResponder={() => true}
          onMoveShouldSetResponder={() => true}
          // Keep the drag instead of handing it to the reader's ScrollView.
          onResponderTerminationRequest={() => false}
          onResponderGrant={follow}
          onResponderMove={follow}
          style={{ flex: 1, height: MIN_TOUCH, justifyContent: "center" }}
        >
          <View
            pointerEvents="none"
            style={{ height: 6, borderRadius: RADIUS.pill, backgroundColor: palette.line }}
          >
            <View
              style={{
                width: `${fraction * 100}%`,
                height: "100%",
                borderRadius: RADIUS.pill,
                backgroundColor: palette.brand,
              }}
            />
          </View>
          <View
            pointerEvents="none"
            style={{
              position: "absolute",
              left: `${fraction * 100}%`,
              marginLeft: -thumb / 2,
              width: thumb,
              height: thumb,
              borderRadius: thumb / 2,
              backgroundColor: palette.brand,
              borderWidth: theme.highContrast ? 3 : 2,
              borderColor: palette.card,
            }}
          />
        </View>
        <Button
          testID={`widget-slider-${spec.name}-plus`}
          label="+"
          accessibilityLabel={`${label}, ${t.increase}`}
          disabled={value >= spec.max}
          onPress={() => onChange(stepSlider(spec, value, 1, "coarse"))}
          style={{ minWidth: MIN_TOUCH }}
        />
      </View>
    </View>
  );
}
