"use client";

import { useEffect, useRef } from "react";
import type { PatternPathProps } from "@/types";
import { getPattern } from "@/utils/patterns";

/** Draws a line pattern in the browser, which keeps hundreds of kilobytes of path data out of the HTML. */
export function PatternPath({ name, ...props }: PatternPathProps) {
  const ref = useRef<SVGPathElement>(null);

  useEffect(() => {
    ref.current?.setAttribute("d", getPattern(name));
  }, [name]);

  return <path ref={ref} fill="none" {...props} />;
}
