import { useApp } from "./app-provider.tsx";
import { nextStep, type NextStep } from "./next-step.ts";
import { useIsOpen } from "./wonder-card.tsx";
import { ORDERED_WONDERS } from "./wonders.ts";

export function useNextStep(after?: string): NextStep {
  const { state, dailySlug } = useApp();
  const isOpen = useIsOpen();
  return nextStep({ progress: state.progress, read: state.passport.explored, dailySlug, wonders: ORDERED_WONDERS, isOpen, after });
}
