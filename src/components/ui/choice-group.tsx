"use client";

import { useId } from "react";
import type { ChoiceGroupProps } from "@/types";

/** Two to four choices side by side, one picked at a time. Always on ink. */
export function ChoiceGroup<Value extends string>({ label, options, value, onChange }: ChoiceGroupProps<Value>) {
  const labelId = useId();

  return (
    <div>
      <p id={labelId} className="mb-3 font-semibold">
        {label}
      </p>
      <div role="group" aria-labelledby={labelId} className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
            className="min-h-12 flex-[1_1_90px] rounded-control border-[1.5px] border-lilac-strong px-2 py-1 text-label font-semibold text-white transition-[scale,background-color,color] active:scale-97 aria-pressed:bg-white aria-pressed:text-ink"
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
