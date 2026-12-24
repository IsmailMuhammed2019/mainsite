import { PatternName } from "@/types";
import type { LargeRosetteProps } from "@/types";
import { cn } from "@/utils/cn";
import { PatternPath } from "./pattern-path";

/** Decoration. Size, position and colour come from className. */
export function LargeRosette({ className, hideOnPhone = true }: LargeRosetteProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="-500 -500 1000 1000"
      className={cn("pointer-events-none absolute max-w-none", hideOnPhone && "hidden split:block", className)}
    >
      <PatternPath
        name={PatternName.RosetteLarge}
        className="animate-settle"
        stroke="currentColor"
        strokeWidth={1}
        opacity={0.6}
      />
    </svg>
  );
}
