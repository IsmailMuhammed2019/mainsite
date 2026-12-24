import type { SectionProps } from "@/types";
import { cn } from "@/utils/cn";

/** A full-width band with page-width content. className styles the content. */
export function Section({ id, tone = "mist", className, children }: SectionProps) {
  return (
    <section id={id} className={cn(tone === "white" && "border-y border-lilac-pale bg-white")}>
      <div className={cn("page-width reveal-children", className)}>{children}</div>
    </section>
  );
}
