"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { getForecastPaths } from "@/utils/forecast";

/** A small chart people can change. The figures are made up and labelled as an example. */
export function ForecastChart() {
  const [months, setMonths] = useState(6);
  const { past, ahead, range } = getForecastPaths(months);

  return (
    <>
      <svg
        role="img"
        aria-label="Line chart: twelve months of past figures, then a forecast whose range widens"
        viewBox="0 0 480 270"
        className="h-auto w-full"
      >
        <path d="M24 246 H456" className="stroke-violet-soft" strokeWidth={1.5} />
        <path d={range} className="animate-fade fill-violet-soft [animation-delay:1100ms]" />
        <g fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
          <path d={past} pathLength={1} strokeDasharray={1} className="animate-draw" />
          <path d={ahead} strokeDasharray="1 9" className="animate-fade [animation-delay:1100ms]" />
        </g>
        <path d="M240 30 V246" className="stroke-lilac-strong" strokeWidth={1.5} />
        <g className="fill-lilac-pale" fontSize={16}>
          <text x={232} y={24} textAnchor="end">
            Past
          </text>
          <text x={248} y={24}>
            Forecast
          </text>
        </g>
      </svg>
      <div className="flex w-full flex-col gap-1 text-label">
        <label htmlFor="months" className="font-semibold">
          Look ahead: {months} {months === 1 ? "month" : "months"}
        </label>
        <input
          id="months"
          type="range"
          min={1}
          max={12}
          value={months}
          onChange={(event) => setMonths(Number(event.target.value))}
          style={{ "--fill": `${((months - 1) / 11) * 100}%` } as CSSProperties}
          className="range h-11 w-full"
        />
        <p className="text-lilac-pale">Example data. The further ahead you look, the wider the likely range.</p>
      </div>
    </>
  );
}
