"use client";

import { Button, TextField } from "@/components/ui";
import { REQUIRED } from "@/constants/forms";
import { useFormSubmit } from "@/hooks/use-form-submit";
import { useAppStore } from "@/store";
import { FormId, ProductId } from "@/types";
import { getText } from "@/utils/form";
import { FormStatus } from "./form-status";
import { FormSuccess } from "./form-success";

/** The short waitlist form in the VerifyNG hero. */
export function WaitlistEmailForm() {
  const joinWaitlist = useAppStore((state) => state.joinWaitlist);
  const { isLoading, isSuccess, formProps } = useFormSubmit(FormId.VerifyngHero, (data) =>
    joinWaitlist({ source: FormId.VerifyngHero, product: ProductId.Verifyng, email: getText(data, "email") }),
  );

  if (isSuccess) return <FormSuccess formId={FormId.VerifyngHero} again="Add another email address" />;

  return (
    <form {...formProps} className="flex max-w-130 flex-col gap-4">
      <div className="flex flex-wrap items-start gap-2.5">
        <div className="flex-[1_1_240px]">
          <TextField
            id="hero-email"
            name="email"
            type="email"
            label="Email address"
            autoComplete="email"
            placeholder="you@example.com"
            required
            requiredMessage={REQUIRED.email}
          />
        </div>
        {/* Lines up with the field, below its label, even when an error appears under it. */}
        <Button
          type="submit"
          variant="light"
          isLoading={isLoading}
          className="h-14 tablet:mt-[calc(var(--text-label)*1.55+var(--spacing)*2)]"
        >
          Join the waitlist
        </Button>
      </div>
      <FormStatus formId={FormId.VerifyngHero} />
    </form>
  );
}
