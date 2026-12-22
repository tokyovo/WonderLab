import type { TuneScene } from "@wonderlab/shared";
import { BeeDance, Brain, Hair, Joint } from "./living.tsx";
import { Bridge, Lightning, Magnet, Puppet, Pyramid } from "./made.tsx";
import { Balance, Body, Cutaway, Flow, Light, Pressure, Valley } from "./plain.tsx";
import { Mars, Planet, Storm, Twinkle, Volcano } from "./planets.tsx";
import { BlackHole, Meteor, Rings, Sky, Wing } from "./space.tsx";
import type { Scene } from "./types.ts";
import { Islands, Lake, Ocean, River, Terraces } from "./water.tsx";
import { Gecko, Typhoon } from "./wild.tsx";

export { SCENE_H } from "./paint.tsx";

export const SCENES: Record<TuneScene, Scene> = {
  wing: Wing, sky: Sky, meteor: Meteor, blackhole: BlackHole, rings: Rings,
  planet: Planet, mars: Mars, twinkle: Twinkle, storm: Storm, volcano: Volcano, lightning: Lightning, typhoon: Typhoon,
  ocean: Ocean, river: River, islands: Islands, lake: Lake, terraces: Terraces, canal: Flow, mountain: Valley, tunnel: Cutaway,
  bridge: Bridge, pyramid: Pyramid, puppet: Puppet, magnet: Magnet,
  bee: BeeDance, gecko: Gecko, joint: Joint, hair: Hair, brain: Brain, sleep: Brain, memory: Brain, heart: Body, muscle: Body, eye: Light,
  valley: Valley, pressure: Pressure, light: Light, cutaway: Cutaway, balance: Balance, flow: Flow, body: Body,
};
