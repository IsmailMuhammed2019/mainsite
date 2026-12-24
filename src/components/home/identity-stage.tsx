"use client";

import { useState } from "react";
import type { PointerEvent } from "react";
import { LiveRosette, PatternPath } from "@/components/patterns";
import { IDENTITY_EXAMPLES } from "@/constants/verifyng";
import { PatternName } from "@/types";
import { LARGE_ROSETTE } from "@/utils/patterns";

const PATTERNS = [LARGE_ROSETTE];
const CHECKS = ["Live photo", "ID match", "Token"];
const TOKEN = IDENTITY_EXAMPLES[0]?.token;

/** VerifyNG at work: a card is scanned, then its token arrives. Plays once, and again on request. */
export function IdentityStage() {
  const [run, setRun] = useState(0);

  function handleTilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", `${(-y * 10).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${(x * 14).toFixed(2)}deg`);
  }

  function resetTilt(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--tilt-x");
    event.currentTarget.style.removeProperty("--tilt-y");
  }

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-140 perspective-distant"
      onPointerMove={handleTilt}
      onPointerLeave={resetTilt}
    >
      <div className="absolute top-1/2 left-[6%] size-[145%] -translate-y-1/2 opacity-70 max-tablet:-left-[3%] max-tablet:size-[106%]">
        <LiveRosette patterns={PATTERNS} className="size-full animate-settle text-violet-border" />
      </div>

      <div
        key={run}
        role="img"
        aria-label="Example: VerifyNG scans an ID card, matches it to a live photo and returns a token"
        className="absolute inset-0 flex items-center justify-center transition-transform duration-500 transform-3d [transform:rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))] motion-reduce:transform-none!"
      >
        {/* The ID card */}
        <div className="relative aspect-[1.586] w-[84%] animate-rise overflow-hidden rounded-panel bg-linear-to-br from-white to-photo-space p-[6%] text-ink shadow-[0_50px_90px_-30px_rgb(0_0_0/0.7)] [animation-delay:150ms]">
          <svg
            viewBox="-160 -160 320 320"
            className="absolute -right-[12%] -bottom-[52%] w-[74%] text-lilac opacity-70"
          >
            <PatternPath name={PatternName.Verifyng} stroke="currentColor" strokeWidth={0.8} />
          </svg>
          <div className="relative flex h-full gap-[6%]">
            <div className="flex w-[34%] items-end justify-center overflow-hidden rounded-photo bg-violet">
              <svg viewBox="0 0 100 124" className="w-full fill-lilac-pale">
                <circle cx={50} cy={50} r={21} />
                <path d="M10 124c2-34 20-46 40-46s38 12 40 46z" />
              </svg>
            </div>
            <div className="flex flex-1 flex-col gap-[7%] pt-[2%]">
              <span className="h-[9%] w-3/4 rounded-full bg-ink" />
              <span className="h-[6%] w-1/2 rounded-full bg-lilac" />
              <span className="mt-auto h-[6%] w-5/6 rounded-full bg-lilac-divider" />
              <span className="h-[6%] w-2/3 rounded-full bg-lilac-divider" />
            </div>
          </div>
          <span className="absolute inset-x-0 top-[94%] h-0.75 animate-scan bg-verified shadow-[0_0_24px_6px_rgb(127_219_151/0.8)] motion-reduce:hidden" />
        </div>

        {/* The answer */}
        <div className="absolute right-0 bottom-[7%] w-[66%] animate-rise rounded-panel border border-violet-soft bg-violet p-5 text-white shadow-[0_30px_60px_-20px_rgb(0_0_0/0.7)] [animation-delay:3000ms] tablet:p-6">
          <p className="flex items-center gap-2.5 text-label font-semibold">
            <svg
              viewBox="-20 -20 40 40"
              className="size-6 animate-done [animation-delay:3300ms] [animation-fill-mode:backwards]"
            >
              <circle r={19} className="fill-verified-on-ink" />
              <path
                d="M-8 0 L-2 7 L9 -6"
                fill="none"
                className="stroke-ink"
                strokeWidth={4}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Verified
          </p>
          <p className="mt-1 font-wide text-[clamp(26px,3vw,38px)] leading-tight font-bold whitespace-nowrap tabular-nums">
            {TOKEN}
          </p>
          <p className="text-label text-lilac-pale">Example only</p>
        </div>

        <ul className="absolute top-[7%] left-0 flex flex-wrap gap-2">
          {CHECKS.map((check, index) => (
            <li
              key={check}
              className="animate-rise rounded-full bg-white px-3.5 py-1 text-label font-semibold text-ink shadow-lg"
              style={{ animationDelay: `${900 + index * 1050}ms` }}
            >
              {check}
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={() => setRun(run + 1)}
        className="absolute bottom-0 left-0 min-h-11 text-label font-semibold text-white underline underline-offset-5 hover:text-lilac-pale motion-reduce:hidden"
      >
        Run it again
      </button>
    </div>
  );
}
