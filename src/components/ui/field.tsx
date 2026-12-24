import type { CheckboxProps, FieldShellProps, SelectFieldProps, TextAreaFieldProps, TextFieldProps } from "@/types";
import { cn } from "@/utils/cn";

const CONTROL =
  "w-full rounded-control border-[1.5px] border-violet-border bg-white px-3.5 text-body text-ink transition-colors placeholder:text-muted placeholder:opacity-100";

function FieldShell({ id, label, children }: FieldShellProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-label font-semibold">
        {label}
      </label>
      {children}
    </div>
  );
}

export function TextField({ id, label, className, ...props }: TextFieldProps) {
  return (
    <FieldShell id={id} label={label}>
      <input id={id} className={cn(CONTROL, "h-13", className)} {...props} />
    </FieldShell>
  );
}

export function TextAreaField({ id, label, className, ...props }: TextAreaFieldProps) {
  return (
    <FieldShell id={id} label={label}>
      <textarea id={id} className={cn(CONTROL, "resize-y py-3", className)} {...props} />
    </FieldShell>
  );
}

export function SelectField({ id, label, options, className, ...props }: SelectFieldProps) {
  return (
    <FieldShell id={id} label={label}>
      <select id={id} className={cn(CONTROL, "h-13", className)} {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

export function Checkbox({ label, ...props }: CheckboxProps) {
  return (
    <label className="flex min-h-11 items-center gap-3 text-label">
      <input type="checkbox" className="size-5.5 shrink-0 accent-lilac" {...props} />
      {label}
    </label>
  );
}
