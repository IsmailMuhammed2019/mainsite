"use client";

import { useEffect, useRef } from "react";
import { useFormRequest } from "@/hooks/use-form-request";
import { useAppStore } from "@/store";
import type { FormSuccessProps } from "@/types";
import { cn } from "@/utils/cn";

/** Takes the place of a form once it has been sent. */
export function FormSuccess({ formId, again, className }: FormSuccessProps) {
  const { message } = useFormRequest(formId);
  const clearRequest = useAppStore((state) => state.clearRequest);
  const heading = useRef<HTMLHeadingElement>(null);

  // The button people pressed is gone, so take them to the answer.
  useEffect(() => heading.current?.focus(), []);

  return (
    <div className={cn("flex flex-col items-start gap-4", className)}>
      <svg aria-hidden="true" viewBox="-20 -20 40 40" className="size-16 animate-done">
        <circle r={19} className="fill-verified" />
        <path
          d="M-8 0 L-2 7 L9 -6"
          pathLength={1}
          strokeDasharray={1}
          fill="none"
          stroke="#fff"
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-draw [animation-delay:200ms] [animation-duration:500ms]"
        />
      </svg>
      <h3 ref={heading} tabIndex={-1} className="font-wide text-subheading font-bold outline-none">
        Thank you
      </h3>
      <p className="max-w-[24em] text-body-large">{message}</p>
      <button
        type="button"
        onClick={() => clearRequest(formId)}
        className="min-h-11 font-semibold underline underline-offset-5"
      >
        {again}
      </button>
    </div>
  );
}
