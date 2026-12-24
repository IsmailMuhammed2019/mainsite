"use client";

import { useEffect } from "react";
import { useAppStore } from "@/store";
import { RequestStatus } from "@/types";
import type { FormId } from "@/types";

/** Progress of one form. Its message is cleared when the form leaves the page. */
export function useFormRequest(formId: FormId) {
  const request = useAppStore((state) => state.requests[formId]);
  const clearRequest = useAppStore((state) => state.clearRequest);

  useEffect(() => () => clearRequest(formId), [clearRequest, formId]);

  return {
    isLoading: request?.status === RequestStatus.Loading,
    message: request?.message ?? "",
  };
}
