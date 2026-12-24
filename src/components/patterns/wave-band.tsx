import { PatternName } from "@/types";
import { PatternPath } from "./pattern-path";

export function WaveBand() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 60" preserveAspectRatio="none" className="block h-15 w-full text-lilac">
      <PatternPath
        name={PatternName.WaveBand}
        stroke="currentColor"
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
