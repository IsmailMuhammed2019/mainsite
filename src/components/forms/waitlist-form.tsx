"use client";

import type { SubmitEvent } from "react";
import { Button, SelectField, TextField } from "@/components/ui";
import { WAITLIST_OPTIONS } from "@/constants/forms";
import { useFormRequest } from "@/hooks/use-form-request";
import { useAppStore } from "@/store";
import { FormId, ProductId } from "@/types";
import type { WaitlistInterest } from "@/types";
import { getOptionalText, getText } from "@/utils/form";
import { FormStatus } from "./form-status";

export function WaitlistForm() {
  const joinWaitlist = useAppStore((state) => state.joinWaitlist);
  const { isLoading } = useFormRequest(FormId.VerifyngWaitlist);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const joined = await joinWaitlist({
      source: FormId.VerifyngWaitlist,
      product: ProductId.Verifyng,
      name: getText(data, "name"),
      email: getText(data, "email"),
      interest: getOptionalText(data, "interest") as WaitlistInterest | undefined,
    });
    if (joined) form.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="form-card flex flex-col gap-4.5 rounded-panel bg-white p-8 text-ink">
      <TextField id="waitlist-name" name="name" label="Name" autoComplete="name" required />
      <TextField id="waitlist-email" name="email" type="email" label="Email address" autoComplete="email" required />
      <SelectField id="waitlist-interest" name="interest" label="I’m interested in" options={WAITLIST_OPTIONS} />
      <Button type="submit" variant="send" disabled={isLoading}>
        Send my details
      </Button>
      <FormStatus formId={FormId.VerifyngWaitlist} />
    </form>
  );
}
