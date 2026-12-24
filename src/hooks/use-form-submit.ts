"use client";

import { useEffect } from "react";
import type { SubmitEvent } from "react";
import { useAppStore } from "@/store";
import type { FormControl, FormId } from "@/types";
import { useFormRequest } from "./use-form-request";

/**
 * Checks a form, takes people to the first problem, and otherwise sends it.
 * Its progress is cleared when the form leaves the page.
 */
export function useFormSubmit(formId: FormId, send: (data: FormData) => Promise<boolean>) {
  const clearRequest = useAppStore((state) => state.clearRequest);
  const { isLoading, isSuccess } = useFormRequest(formId);

  useEffect(() => () => clearRequest(formId), [clearRequest, formId]);

  function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    // Spaces alone don't count as an answer.
    form.querySelectorAll<FormControl>("input[required], textarea[required]").forEach((field) => {
      if (!field.value.trim()) field.value = "";
    });
    if (!form.checkValidity()) {
      form.querySelector<FormControl>("input:invalid, select:invalid, textarea:invalid")?.focus();
      return;
    }
    void send(new FormData(form));
  }

  return { isLoading, isSuccess, formProps: { onSubmit, noValidate: true } };
}
