import type { FormControl } from "@/types";

/** At least one dot after the @, which browsers don't insist on. */
export const EMAIL_PATTERN = "[^@\\s]+@[^@\\s]+\\.[^@\\s]+";

/** What is wrong with a field, in words that say how to fix it. Empty when nothing is. */
export function getFieldError(field: FormControl, requiredMessage: string): string {
  const { validity } = field;
  if (field.required && !field.value.trim()) return requiredMessage;
  if (field.type === "email" && !validity.valid) return "Enter an email address like name@example.com";
  return validity.valid ? "" : field.validationMessage;
}
