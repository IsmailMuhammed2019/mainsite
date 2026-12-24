"use client";

import { useFieldCheck } from "@/hooks/use-field-check";
import type { CheckboxProps, FieldShellProps, SelectFieldProps, TextAreaFieldProps, TextFieldProps } from "@/types";
import { cn } from "@/utils/cn";
import { EMAIL_PATTERN } from "@/utils/validation";

const CONTROL = cn(
  "w-full rounded-control border-[1.5px] border-violet-border bg-mist px-4 text-body text-ink",
  "transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-muted placeholder:opacity-100",
  "hover:border-violet focus:border-violet focus:bg-white focus:shadow-[0_8px_24px_-12px_rgb(75_53_139/0.5)]",
  "aria-invalid:border-error aria-invalid:bg-white",
);

function FieldShell({ id, label, error, errorId, children }: FieldShellProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-label font-semibold">
        {label}
      </label>
      <div className="relative">{children}</div>
      {error && (
        <p id={errorId} className="flex animate-arrive items-start gap-2 text-label font-medium text-(--error-text)">
          <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-[0.2em] size-4 shrink-0" fill="none">
            <circle cx={10} cy={10} r={8.5} stroke="currentColor" strokeWidth={2} />
            <path d="M10 5.5v5.5M10 14.2v.1" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({ id, label, requiredMessage, className, ...props }: TextFieldProps) {
  const { error, errorId, isComplete, fieldProps } = useFieldCheck(id, requiredMessage);

  return (
    <FieldShell id={id} label={label} error={error} errorId={errorId}>
      <input
        id={id}
        pattern={props.type === "email" ? EMAIL_PATTERN : undefined}
        className={cn(CONTROL, "h-14 pr-12", className)}
        {...props}
        {...fieldProps}
      />
      {isComplete && (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 animate-done text-verified"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12.5l5 5L19.5 7" />
        </svg>
      )}
    </FieldShell>
  );
}

/** Grows with what people write. */
export function TextAreaField({ id, label, requiredMessage, className, ...props }: TextAreaFieldProps) {
  const { error, errorId, fieldProps } = useFieldCheck(id, requiredMessage);

  return (
    <FieldShell id={id} label={label} error={error} errorId={errorId}>
      <textarea
        id={id}
        className={cn(CONTROL, "block field-sizing-content max-h-100 min-h-32 resize-y py-3.5", className)}
        {...props}
        {...fieldProps}
      />
    </FieldShell>
  );
}

export function SelectField({ id, label, options, className, ...props }: SelectFieldProps) {
  return (
    <FieldShell id={id} label={label}>
      <select id={id} className={cn(CONTROL, "h-14 cursor-pointer appearance-none pr-12", className)} {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-violet"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 9.5l6 6 6-6" />
      </svg>
    </FieldShell>
  );
}

export function Checkbox({ label, ...props }: CheckboxProps) {
  return (
    <label className="group flex min-h-11 cursor-pointer items-center gap-3 text-label">
      <span className="relative size-6 shrink-0">
        <input
          type="checkbox"
          className="peer absolute inset-0 size-full cursor-pointer appearance-none rounded-control border-[1.5px] border-violet-border bg-mist transition-colors group-hover:border-violet checked:border-violet checked:bg-violet"
          {...props}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute inset-0 size-full scale-50 p-1 text-white opacity-0 transition-[scale,opacity] peer-checked:scale-100 peer-checked:opacity-100"
          fill="none"
          stroke="currentColor"
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12.5l5 5L19.5 7" />
        </svg>
      </span>
      {label}
    </label>
  );
}
