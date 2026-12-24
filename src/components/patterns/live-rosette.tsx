"use client";

import { useEffect, useRef } from "react";
import { useAppStore } from "@/store";
import type { LiveRosetteProps, RosetteRenderer } from "@/types";
import { cn } from "@/utils/cn";
import { createRosetteRenderer } from "@/utils/rosette-renderer";

/** Decoration: a rosette with drifting lines that morphs between patterns. Coloured by its text colour. */
export function LiveRosette({ patterns, active = 0, lineWidth = 1, className }: LiveRosetteProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<RosetteRenderer>(null);
  const isPaused = useAppStore((state) => state.isMotionPaused);

  useEffect(() => {
    if (!canvas.current) return;
    const current = createRosetteRenderer(canvas.current, patterns, 0, lineWidth);
    renderer.current = current;
    return () => current?.destroy();
  }, [patterns, lineWidth]);

  useEffect(() => renderer.current?.setActive(active), [active, patterns, lineWidth]);
  useEffect(() => renderer.current?.setPaused(isPaused), [isPaused, patterns, lineWidth]);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className={cn("pointer-events-none transition-colors duration-700", className)}
    />
  );
}
