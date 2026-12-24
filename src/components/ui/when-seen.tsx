"use client";

import { useRef } from "react";
import { useInView } from "@/hooks/use-in-view";
import type { WithChildren, WithClassName } from "@/types";

/** Holds the CSS animations inside it until it is on screen, and rests them when it leaves. */
export function WhenSeen({ children, className }: WithChildren & WithClassName) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref);

  return (
    <div ref={ref} data-seen={isInView} className={className}>
      {children}
    </div>
  );
}
