import { TUNE_SCENES, type TuneScene } from "@wonderlab/shared";
import { Plain } from "./plain.tsx";
import { BlackHole, Meteor, Rings, Sky, Wing } from "./space.tsx";
import type { Scene } from "./types.ts";
import { Islands, Lake, Ocean, River, Terraces } from "./water.tsx";

export { SCENE_H } from "./paint.tsx";

const DRAWN: Partial<Record<TuneScene, Scene>> = {
  wing: Wing, sky: Sky, meteor: Meteor, blackhole: BlackHole, rings: Rings,
  ocean: Ocean, river: River, islands: Islands, lake: Lake, terraces: Terraces,
};

export const SCENES = Object.fromEntries(TUNE_SCENES.map((name) => [name, DRAWN[name] ?? Plain])) as Record<TuneScene, Scene>;
