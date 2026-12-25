import { ENGINES, type Engine, type Lab, type Mission } from "../labs/index.ts";
import { BONUSES } from "./table.ts";

export { BONUSES, type Bonus } from "./table.ts";

// The lab with its bonus as every mission, so hints and wins read a bonus like
// any other goal. null when the wonder has none, or when this level already
// asks for the same thing to win a star.
export function bonusLab(slug: string, lab: Lab): Lab | null {
  const bonus = BONUSES[slug];
  if (!bonus || bonus.engine !== lab.engine) return null;
  if (lab.missions.some(({ goal }) => JSON.stringify(goal) === JSON.stringify(bonus.goal))) return null;
  const mission: Mission<unknown> = { text: bonus.text, goal: bonus.goal };
  return { ...lab, missions: [mission, mission, mission] } as Lab;
}

export function missionWon(lab: Lab, input: unknown, mission: 0 | 1 | 2): boolean {
  // The engine, config, goal and input come from the same lab, which the union cannot express.
  const engine = ENGINES[lab.engine] as unknown as Engine<unknown, unknown, unknown, unknown>;
  return engine.met(lab.missions[mission].goal, engine.read(lab.config, input));
}
