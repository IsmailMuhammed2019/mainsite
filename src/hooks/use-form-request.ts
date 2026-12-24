"use client";

import { useAppStore } from "@/store";
import { RequestStatus } from "@/types";
import type { FormId } from "@/types";

/** Progress of one form. */
export function useFormRequest(formId: FormId) {
  const request = useAppStore((state) => state.requests[formId]);

  return {
    isLoading: request?.status === RequestStatus.Loading,
    isSuccess: request?.status === RequestStatus.Success,
    isError: request?.status === RequestStatus.Error,
    message: request?.message ?? "",
  };
}
