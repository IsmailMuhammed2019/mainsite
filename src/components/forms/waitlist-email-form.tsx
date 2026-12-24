"use client";

import type { SubmitEvent } from "react";
import { Button, TextField } from "@/components/ui";
import { useFormRequest } from "@/hooks/use-form-request";
import { useAppStore } from "@/store";
import { FormId, ProductId } from "@/types";
import { getText } from "@/utils/form";
import { FormStatus } from "./form-status";

/** The short waitlist form in the VerifyNG hero. */
export function WaitlistEmailForm() {
  const joinWaitlist = useAppStore((state) => state.joinWaitlist);
  const { isLoading } = useFormRequest(FormId.VerifyngHero);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    const joined = await joinWaitlist({
      source: FormId.VerifyngHero,
      product: ProductId.Verifyng,
      email: getText(new FormData(form), "email"),
    });
    if (joined) form.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-130 flex-col gap-4">
      <div className="flex flex-wrap items-end gap-2.5">
        <div className="flex-[1_1_260px]">
          <TextField
            id="hero-email"
            name="email"
            type="email"
            label="Email address"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </div>
        <Button type="submit" variant="light" disabled={isLoading}>
          Join the waitlist
        </Button>
      </div>
      <FormStatus formId={FormId.VerifyngHero} />
    </form>
  );
}
