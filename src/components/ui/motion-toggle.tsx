"use client";

import { useEffect } from "react";
import { useAppStore } from "@/store";

/** Lets people stop everything that moves by itself. */
export function MotionToggle() {
  const isPaused = useAppStore((state) => state.isMotionPaused);
  const toggle = useAppStore((state) => state.toggleMotion);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-motion-paused", isPaused);
  }, [isPaused]);

  return (
    <button type="button" onClick={toggle} className="text-violet underline hover:text-ink">
      {isPaused ? "Play motion" : "Pause motion"}
    </button>
  );
}
