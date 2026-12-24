import { WONDERS, type Text, type Wonder } from "@wonderlab/shared";
import { useEffect, useRef } from "react";
import { AppState } from "react-native";
import { useApp } from "../app-provider.tsx";
import { createDesk, type Desk } from "./lab-sound-desk.ts";
import { labSoundOut } from "./lab-sound-out.ts";
import { labChange, soundNote } from "./lab-sound.ts";

// A lab is known by its config, which every set of missions shares.
const byConfig = new Map<unknown, Wonder>(WONDERS.map((wonder) => [wonder.lab.config, wonder]));

// Makes a lab sound when the reader changes its setting. Nothing is loaded
// until then, so a lab that is only a picture stays silent.
export function useLabSound(config: unknown, input: unknown): void {
  const on = useApp().family.sound;
  const before = useRef(input);
  const desk = useRef<Desk | null>(null);
  useEffect(() => {
    const was = before.current;
    before.current = input;
    const wonder = byConfig.get(config);
    if (was === input || !on || !wonder) return;
    desk.current ??= createDesk(labSoundOut);
    desk.current.change(labChange(wonder.slug, wonder.lab, was, input));
  }, [config, input, on]);
  useEffect(() => {
    if (!on) desk.current?.hush();
  }, [on]);
  useEffect(() => {
    // Android would carry on with a cut-off sound when the app comes back.
    const watch = AppState.addEventListener("change", (status) => {
      if (status !== "active") desk.current?.hush();
    });
    return () => {
      watch.remove();
      if (!desk.current) return;
      desk.current.hush();
      desk.current = null;
      labSoundOut.close();
    };
  }, []);
}

// The line that says how a wave lab's sound differs from the real thing.
export function useSoundNote(config: unknown, rate: number): Text | null {
  const on = useApp().family.sound;
  const wonder = byConfig.get(config);
  return on && wonder ? soundNote(wonder.slug, rate) : null;
}
