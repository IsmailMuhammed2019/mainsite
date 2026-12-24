"use client";

import { useFormRequest } from "@/hooks/use-form-request";
import type { FormStatusProps } from "@/types";

/** Tells the visitor, and screen readers, how sending went. */
export function FormStatus({ formId }: FormStatusProps) {
  const { message } = useFormRequest(formId);

  return (
    <p role="status" className="min-h-6.25 text-label">
      {message && (
        <span key={message} className="block animate-arrive">
          {message}
        </span>
      )}
    </p>
  );
}
