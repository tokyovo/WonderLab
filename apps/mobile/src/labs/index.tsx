// The playable lab of a wonder, one component per engine.
//
// Stable testIDs. A slider called `x` also has `x-minus`, `x-plus` and `x-value`.
//   every lab   lab-scene, lab-status, lab-reset
//   float       lab-cargo (drag), lab-add, lab-remove, lab-size (slider), lab-material-N
//   launch      lab-part-tank, lab-part-engine (drag), lab-launch, lab-engines, lab-tanks (sliders)
//   orbit       lab-body (drag), lab-back, lab-forward (5 degrees each)
//   waves       lab-wave, lab-finder (drag), lab-rate (slider), lab-strength-minus, lab-strength-plus
//   particles   lab-gauge (drag), lab-less, lab-more, lab-value (slider)
//   mix         lab-item-N (drag), lab-vessel, lab-add-N
//   tune        lab-slider-N (slider)
//   grow        lab-meadow, lab-timeline (drag), lab-next, lab-place-N, lab-share-N
//   arrange     lab-card-N (drag), lab-spot-N, lab-tray, lab-check
//   scale       lab-zoom (drag), lab-smaller, lab-bigger (a quarter power each)
import type { Lab } from "@wonderlab/shared";
import { ArrangeLab } from "./arrange.tsx";
import { FloatLab } from "./float.tsx";
import { GrowLab } from "./grow.tsx";
import { LaunchLab } from "./launch.tsx";
import { MixLab } from "./mix.tsx";
import { OrbitLab } from "./orbit.tsx";
import { ParticlesLab } from "./particles.tsx";
import { ScaleLab } from "./scale.tsx";
import { TuneLab } from "./tune.tsx";
import type { LabProps } from "./use-lab.ts";
import { WavesLab } from "./waves.tsx";

export type LabViewProps = LabProps<Lab>;

export function LabView({ lab, ...rest }: LabViewProps) {
  switch (lab.engine) {
    case "float":
      return <FloatLab lab={lab} {...rest} />;
    case "launch":
      return <LaunchLab lab={lab} {...rest} />;
    case "orbit":
      return <OrbitLab lab={lab} {...rest} />;
    case "waves":
      return <WavesLab lab={lab} {...rest} />;
    case "particles":
      return <ParticlesLab lab={lab} {...rest} />;
    case "mix":
      return <MixLab lab={lab} {...rest} />;
    case "tune":
      return <TuneLab lab={lab} {...rest} />;
    case "grow":
      return <GrowLab lab={lab} {...rest} />;
    case "arrange":
      return <ArrangeLab lab={lab} {...rest} />;
    case "scale":
      return <ScaleLab lab={lab} {...rest} />;
  }
}
