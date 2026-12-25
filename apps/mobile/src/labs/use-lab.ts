import type { Engine, Locale, Mission, Triple } from "@wonderlab/shared";
import { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useLabSound } from "./lab-sound-hook.ts";
import { LabRoomContext, LabStillContext } from "./room.ts";

export type OnMission = (index: 0 | 1 | 2) => void;
export type LabProps<L> = {
  readonly lab: L;
  readonly locale: Locale;
  readonly accent: string;
  readonly onMission: OnMission;
};

const SETTLE_MS = 800;

// Holds the reader's input and reports each mission once. By default a mission
// counts after the input has been still for a moment. With settle: false the
// lab calls finish(input) itself, at the end of a flight or a check.
export function useLab<C, I, R, G>(
  engine: Engine<C, I, R, G>,
  lab: { readonly config: C; readonly missions: Triple<Mission<G>> },
  onMission: OnMission,
  { settle = true }: { settle?: boolean } = {},
) {
  const { config, missions } = lab;
  const still = useContext(LabStillContext);
  const [chosen, setInput] = useState(() => engine.start(config));
  // The picture's input was written for this very lab, which the context cannot say.
  const input = still ? (still.input as I) : chosen;
  const reading = useMemo(() => engine.read(config, input), [engine, config, input]);
  useLabSound(config, still ? null : input);
  const { onInput, onTry } = useContext(LabRoomContext) ?? {};
  useEffect(() => onInput?.(input), [onInput, input]);
  const fired = useRef(new Set<number>());
  const report = useRef(onMission);
  useEffect(() => {
    report.current = onMission;
  });
  const finish = useCallback(
    (final: I) => {
      const result = engine.read(config, final);
      ([0, 1, 2] as const).forEach((i) => {
        if (fired.current.has(i) || !engine.met(missions[i].goal, result)) return;
        fired.current.add(i);
        report.current(i);
      });
      onTry?.(final);
    },
    [engine, config, missions, onTry],
  );
  useEffect(() => {
    if (!settle || still) return;
    const id = setTimeout(() => finish(input), SETTLE_MS);
    return () => clearTimeout(id);
  }, [settle, still, finish, input]);
  const reset = useCallback(() => setInput(engine.start(config)), [engine, config]);
  return { input, setInput, reading, finish, reset };
}
