"use client";

import { useFormRequest } from "@/hooks/use-form-request";
import type { FormStatusProps } from "@/types";

/** Says when something is being sent, and what to do if it couldn't be. */
export function FormStatus({ formId }: FormStatusProps) {
  const { message, isError } = useFormRequest(formId);

  return (
    <div role="status" className="empty:hidden">
      {isError ? (
        <p
          key={message}
          className="animate-arrive rounded-control border-[1.5px] border-(--error-text) px-4 py-3 text-label font-medium text-(--error-text)"
        >
          {message}
        </p>
      ) : (
        message && <p className="sr-only">{message}</p>
      )}
    </div>
  );
}
