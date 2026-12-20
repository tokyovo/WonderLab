import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  NARRATION_RATES,
  isNarrationRate,
  type Locale,
  type NarrationRate,
} from "@wonderlab/shared";
import { NO_VOICE, UI } from "./copy.ts";
import {
  createSpeechNarrator,
  readSpeechEnv,
  type NarrationScript,
  type NarrationState,
  type Narrator,
} from "./narration.ts";
import { readNarrationRate, writeNarrationRate } from "./storage.ts";

export type Narration = {
  readonly state: NarrationState;
  readonly rate: NarrationRate;
  readonly paragraphCount: number;
  readonly narrator: Narrator;
  readonly changeRate: (rate: NarrationRate) => void;
};

export function useNarration(script: NarrationScript): Narration {
  const [rate, setRate] = useState<NarrationRate>(readNarrationRate);
  const narrator = useMemo(
    () => createSpeechNarrator(readSpeechEnv(), script, readNarrationRate()),
    [script],
  );
  useEffect(() => narrator.connect(), [narrator]);
  const state = useSyncExternalStore(narrator.subscribe, narrator.getState);
  return {
    state,
    rate,
    paragraphCount: script.paragraphs.length,
    narrator,
    changeRate(next) {
      setRate(next);
      writeNarrationRate(next);
      narrator.setRate(next);
    },
  };
}

function statusText(locale: Locale, state: NarrationState, count: number): string {
  const t = UI[locale];
  switch (state.status) {
    case "unsupported":
      return t.listenUnsupported;
    case "no-voice":
      return NO_VOICE[locale][state.locale];
    case "idle":
      return t.listenHint;
    case "playing":
      return `${t.listenReading} ${state.index + 1}/${count}`;
    case "paused":
      return `${t.listenPaused} ${state.index + 1}/${count}`;
  }
}

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
      <path d={d} />
    </svg>
  );
}

export function ListenBar({ locale, narration }: { locale: Locale; narration: Narration }) {
  const t = UI[locale];
  const { state, rate, narrator } = narration;
  const available = state.status !== "unsupported" && state.status !== "no-voice";
  const active = state.status === "playing" || state.status === "paused";
  return (
    <section className="listen-bar" aria-label={t.listen} data-narration={state.status}>
      <p className="listen-title">
        <Icon d="M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" />
        {t.listen}
      </p>
      <div className="listen-controls">
        <button
          type="button"
          disabled={!available || state.status === "playing"}
          onClick={narrator.play}
        >
          <Icon d="M8 5v14l11-7z" />
          {t.listenPlay}
        </button>
        <button
          type="button"
          aria-pressed={state.status === "paused"}
          disabled={!active}
          onClick={state.status === "paused" ? narrator.play : narrator.pause}
        >
          <Icon d="M7 5h4v14H7zM13 5h4v14h-4z" />
          {t.listenPause}
        </button>
        <button type="button" disabled={!active} onClick={narrator.stop}>
          <Icon d="M6 6h12v12H6z" />
          {t.listenStop}
        </button>
        <label className="listen-rate">
          <span>{t.listenSpeed}</span>
          <select
            value={rate}
            disabled={!available}
            onChange={(event) => {
              const next = Number(event.target.value);
              if (isNarrationRate(next)) narration.changeRate(next);
            }}
          >
            {NARRATION_RATES.map((option) => (
              <option key={option} value={option}>
                {option}×
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="listen-status" role="status">
        {statusText(locale, state, narration.paragraphCount)}
      </p>
    </section>
  );
}
