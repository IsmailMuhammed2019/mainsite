import type { LargeRosetteProps } from "@/types";
import { cn } from "@/utils/cn";
import { LARGE_ROSETTE } from "@/utils/patterns";
import { LiveRosette } from "./live-rosette";

const PATTERNS = [LARGE_ROSETTE];

/** Decoration. Size, position and colour come from className. */
export function LargeRosette({ className, hideOnPhone = true }: LargeRosetteProps) {
  return (
    <div className={cn("pointer-events-none absolute opacity-60", hideOnPhone && "hidden split:block", className)}>
      <LiveRosette patterns={PATTERNS} className="size-full animate-settle" />
    </div>
  );
}
