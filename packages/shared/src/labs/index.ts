import type { DepthLevel } from "../domain.ts";
import { arrangeEngine, type ArrangeConfig, type ArrangeGoal } from "./arrange.ts";
import { floatEngine, type FloatConfig, type FloatGoal } from "./float.ts";
import { growEngine, type GrowConfig, type GrowGoal } from "./grow.ts";
import { launchEngine, type LaunchConfig, type LaunchGoal } from "./launch.ts";
import { mixEngine, type MixConfig, type MixGoal } from "./mix.ts";
import { orbitEngine, type OrbitConfig, type OrbitGoal } from "./orbit.ts";
import { particlesEngine, type ParticlesConfig, type ParticlesGoal } from "./particles.ts";
import { scaleEngine, type ScaleConfig, type ScaleGoal } from "./scale.ts";
import { tuneEngine, type TuneConfig, type TuneGoal } from "./tune.ts";
import type { Engine, Text, Triple } from "./types.ts";
import { wavesEngine, type WavesConfig, type WavesGoal } from "./waves.ts";

export * from "./arrange.ts";
export * from "./float.ts";
export * from "./grow.ts";
export * from "./hint.ts";
export * from "./launch.ts";
export * from "./mix.ts";
export * from "./numbers.ts";
export * from "./orbit.ts";
export * from "./particles.ts";
export * from "./scale.ts";
export * from "./tune.ts";
export * from "./types.ts";
export * from "./waves.ts";

type Specs = {
  readonly float: { config: FloatConfig; goal: FloatGoal };
  readonly launch: { config: LaunchConfig; goal: LaunchGoal };
  readonly orbit: { config: OrbitConfig; goal: OrbitGoal };
  readonly waves: { config: WavesConfig; goal: WavesGoal };
  readonly particles: { config: ParticlesConfig; goal: ParticlesGoal };
  readonly mix: { config: MixConfig; goal: MixGoal };
  readonly tune: { config: TuneConfig; goal: TuneGoal };
  readonly grow: { config: GrowConfig; goal: GrowGoal };
  readonly arrange: { config: ArrangeConfig; goal: ArrangeGoal };
  readonly scale: { config: ScaleConfig; goal: ScaleGoal };
};
export type EngineId = keyof Specs;
export type Mission<Goal> = { readonly text: Text; readonly goal: Goal };
export type LabOf<E extends EngineId> = {
  readonly engine: E;
  readonly config: Specs[E]["config"];
  readonly missions: Triple<Mission<Specs[E]["goal"]>>;
  // Gentler missions for ages 6 to 9, when the usual three ask too much.
  readonly kids?: Triple<Mission<Specs[E]["goal"]>>;
  // The lab as each story card explains it, in card order. null keeps the card's emoji.
  readonly shots?: readonly (LabInput<E> | null)[];
};
export type Lab = { [E in EngineId]: LabOf<E> }[EngineId];
export type LabInput<E extends EngineId> = ReturnType<(typeof ENGINES)[E]["start"]>;

export const ENGINES = {
  float: floatEngine,
  launch: launchEngine,
  orbit: orbitEngine,
  waves: wavesEngine,
  particles: particlesEngine,
  mix: mixEngine,
  tune: tuneEngine,
  grow: growEngine,
  arrange: arrangeEngine,
  scale: scaleEngine,
} as const;

// The lab with the missions that suit this reader.
export function labFor(lab: Lab, level: DepthLevel): Lab {
  return level === "kids" && lab.kids ? ({ ...lab, missions: lab.kids } as Lab) : lab;
}

// Everything wrong with a lab: a broken config, a mission nobody can win, or
// one that is already won before the reader touches anything.
export function labIssues(lab: Lab): string[] {
  // The engine and its config come from the same lab, which the union cannot express.
  const engine = ENGINES[lab.engine] as unknown as Engine<unknown, unknown, unknown, unknown>;
  const sets = [["", lab.missions], ["kids ", lab.kids ?? []]] as const;
  const goals = sets.flatMap(([, missions]) => missions.map((mission) => mission.goal));
  const names = sets.flatMap(([name, missions]) => missions.map((_, i) => `${name}mission ${i + 1}`));
  const issues = [...engine.issues(lab.config, goals)];
  if (issues.length > 0) return issues;
  const start = engine.read(lab.config, engine.start(lab.config));
  const readings = [...engine.inputs(lab.config)].map((input) => engine.read(lab.config, input));
  goals.forEach((goal, i) => {
    if (engine.met(goal, start)) issues.push(`${names[i]} is won at the start`);
    if (!readings.some((reading) => engine.met(goal, reading))) issues.push(`${names[i]} cannot be won`);
  });
  return issues;
}
