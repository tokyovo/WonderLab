import { useApp } from "./app-provider.tsx";
import { nextStep, type NextStep } from "./next-step.ts";
import { useIsOpen } from "./wonder-card.tsx";
import { ORDERED_WONDERS } from "./wonders.ts";

// null while Today's Wonder loads. A wonder left half way needs no waiting.
export function useNextStep(): NextStep | null {
  const { state, daily } = useApp();
  const isOpen = useIsOpen();
  const dailySlug = daily.kind === "ready" ? daily.value.topic.slug : "";
  const next = nextStep({ progress: state.progress, dailySlug, wonders: ORDERED_WONDERS, isOpen });
  return daily.kind === "loading" && next.kind !== "continue" ? null : next;
}
