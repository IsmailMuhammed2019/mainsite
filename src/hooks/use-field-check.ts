"use client";

import { useState } from "react";
import type { FocusEvent, FormEvent, InvalidEvent } from "react";
import type { FormControl } from "@/types";
import { getFieldError } from "@/utils/validation";

/**
 * Checks one field without nagging: an empty field is only pointed out when the
 * form is sent, and an error goes away as soon as it is fixed.
 */
export function useFieldCheck(id: string, requiredMessage = "Fill in this field") {
  const [error, setError] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const errorId = `${id}-error`;

  function check(field: FormControl) {
    const next = getFieldError(field, requiredMessage);
    setError(next);
    setIsComplete(!next && field.value.trim() !== "");
  }

  return {
    error,
    errorId,
    isComplete,
    fieldProps: {
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? errorId : undefined,
      onInvalid: (event: InvalidEvent<FormControl>) => {
        event.preventDefault(); // our message replaces the browser's bubble
        check(event.currentTarget);
      },
      onBlur: (event: FocusEvent<FormControl>) => {
        if (event.currentTarget.value.trim()) check(event.currentTarget);
      },
      onInput: (event: FormEvent<FormControl>) => {
        if (error) check(event.currentTarget);
        else setIsComplete(false);
      },
    },
  };
}
