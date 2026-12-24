"use client";

import { Button, SelectField, TextField } from "@/components/ui";
import { FORM_CARD, REQUIRED, WAITLIST_OPTIONS } from "@/constants/forms";
import { useFormSubmit } from "@/hooks/use-form-submit";
import { useAppStore } from "@/store";
import { FormId, ProductId } from "@/types";
import type { WaitlistInterest } from "@/types";
import { getOptionalText, getText } from "@/utils/form";
import { FormStatus } from "./form-status";
import { FormSuccess } from "./form-success";

export function WaitlistForm() {
  const joinWaitlist = useAppStore((state) => state.joinWaitlist);
  const { isLoading, isSuccess, formProps } = useFormSubmit(FormId.VerifyngWaitlist, (data) =>
    joinWaitlist({
      source: FormId.VerifyngWaitlist,
      product: ProductId.Verifyng,
      name: getText(data, "name"),
      email: getText(data, "email"),
      interest: getOptionalText(data, "interest") as WaitlistInterest | undefined,
    }),
  );

  if (isSuccess) return <FormSuccess formId={FormId.VerifyngWaitlist} again="Add someone else" className={FORM_CARD} />;

  return (
    <form {...formProps} className={FORM_CARD}>
      <TextField
        id="waitlist-name"
        name="name"
        label="Name"
        autoComplete="name"
        required
        requiredMessage={REQUIRED.name}
      />
      <TextField
        id="waitlist-email"
        name="email"
        type="email"
        label="Email address"
        autoComplete="email"
        placeholder="you@example.com"
        required
        requiredMessage={REQUIRED.email}
      />
      <SelectField id="waitlist-interest" name="interest" label="I’m interested in" options={WAITLIST_OPTIONS} />
      <FormStatus formId={FormId.VerifyngWaitlist} />
      <Button type="submit" variant="send" isLoading={isLoading}>
        Send my details
      </Button>
    </form>
  );
}
