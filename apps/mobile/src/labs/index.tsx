import type { Lab } from "@wonderlab/shared";
import { FloatLab } from "./float.tsx";
import { LaunchLab } from "./launch.tsx";
import { OrbitLab } from "./orbit.tsx";
import type { LabProps } from "./use-lab.ts";

export type LabViewProps = LabProps<Lab>;

export function LabView({ lab, ...rest }: LabViewProps) {
  switch (lab.engine) {
    case "float":
      return <FloatLab lab={lab} {...rest} />;
    case "launch":
      return <LaunchLab lab={lab} {...rest} />;
    case "orbit":
      return <OrbitLab lab={lab} {...rest} />;
    default:
      return null;
  }
}
