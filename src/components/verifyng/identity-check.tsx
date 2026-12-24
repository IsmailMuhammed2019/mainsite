"use client";

import { useEffect, useRef, useState } from "react";
import { LiveRosette } from "@/components/patterns";
import { ChoiceGroup } from "@/components/ui";
import { IDENTITY_EXAMPLES } from "@/constants/verifyng";
import { cn } from "@/utils/cn";
import { productBands } from "@/utils/patterns";

const STAGES = ["Taking a live photo", "Matching it to your ID", "Verified. Your token is"];
const LAST_STAGE = STAGES.length - 1;
const STAGE_MS = 850;

const OPTIONS = IDENTITY_EXAMPLES.map(({ label }) => ({ value: label, label }));

/** One pattern for each organisation. */
const PATTERNS = IDENTITY_EXAMPLES.map(({ waves }) => productBands(waves));

/** An example check: pick who is asking and watch it run through to a token. */
export function IdentityCheck() {
  const [asker, setAsker] = useState(OPTIONS[0]?.value ?? "");
  const [stage, setStage] = useState(LAST_STAGE);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const active = IDENTITY_EXAMPLES.findIndex(({ label }) => label === asker);
  const example = IDENTITY_EXAMPLES[active];
  const isDone = stage === LAST_STAGE;

  useEffect(() => () => clearTimeout(timer.current), []);

  function runFrom(next: number) {
    setStage(next);
    if (next < LAST_STAGE) timer.current = setTimeout(() => runFrom(next + 1), STAGE_MS);
  }

  function handleChange(value: string) {
    clearTimeout(timer.current);
    setAsker(value);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    runFrom(reduceMotion ? LAST_STAGE : 0);
  }

  return (
    <div className="on-dark relative flex flex-col gap-5.5 rounded-panel border border-violet-soft bg-ink p-7 text-white shadow-[0_50px_90px_-30px_rgb(0_0_0/0.7)]">
      <ChoiceGroup label="Who is asking for your ID?" options={OPTIONS} value={asker} onChange={handleChange} />
      <div className="relative aspect-square w-full max-w-82.5 self-center">
        <LiveRosette
          patterns={PATTERNS}
          active={active}
          lineWidth={0.9}
          className={cn(
            "absolute inset-0 size-full",
            isDone ? "text-verified-on-ink" : "animate-turn text-lilac-strong",
          )}
        />
        <svg
          role="img"
          aria-label="Line pattern surrounding a portrait"
          viewBox="-160 -160 320 320"
          className="absolute inset-0 size-full"
        >
          <circle r={60} className="fill-ink" />
          <g fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round">
            <circle cy={-14} r={19} />
            <path d="M-35 36 C-32 10 32 10 35 36" />
          </g>
          {isDone && (
            <g transform="translate(44 40)">
              <g className="animate-done">
                <circle r={19} className="fill-verified-on-ink" />
                <path
                  d="M-8 0 L-2 7 L9 -6"
                  fill="none"
                  className="stroke-ink"
                  strokeWidth={4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </g>
          )}
        </svg>
      </div>
      <div
        aria-live="polite"
        className="flex flex-wrap items-end justify-between gap-2.5 border-t border-violet-soft pt-4.5"
      >
        <div>
          <p className="text-label text-lilac-pale">{STAGES[stage]}</p>
          <p className="mt-0.5 font-wide text-token-code font-bold tabular-nums">
            {isDone ? example?.token : "•••• ••••"}
          </p>
        </div>
        <p className="text-label text-lilac-pale">Example only</p>
      </div>
    </div>
  );
}
