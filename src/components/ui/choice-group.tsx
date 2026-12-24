"use client";

import { useId } from "react";
import type { ChoiceGroupProps } from "@/types";
import { cn } from "@/utils/cn";

/** Two to four choices side by side, one picked at a time. */
export function ChoiceGroup<Value extends string>({
  label,
  options,
  value,
  onChange,
  isOnWhite,
}: ChoiceGroupProps<Value>) {
  const labelId = useId();

  return (
    <div className="@container">
      <p id={labelId} className="mb-3 font-semibold">
        {label}
      </p>
      <div
        role="group"
        aria-labelledby={labelId}
        className={cn("flex gap-2", isOnWhite ? "flex-col @sm:flex-row" : "flex-wrap")}
      >
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
            className={cn(
              "min-h-12 rounded-control border-[1.5px] px-2 py-1 text-label font-semibold transition-[scale,background-color,color] active:scale-97",
              isOnWhite
                ? "border-violet-border text-violet @sm:flex-1 hover:bg-mist aria-pressed:border-violet aria-pressed:bg-violet aria-pressed:text-white"
                : "flex-[1_1_90px] border-lilac-strong text-white aria-pressed:bg-white aria-pressed:text-ink",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
