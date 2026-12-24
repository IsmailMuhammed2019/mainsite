import type { Metadata } from "next";
import { WaitlistForm } from "@/components/forms";
import { FormSection, Questions } from "@/components/sections";
import { Audiences, Steps, VerifyngHero } from "@/components/verifyng";
import { VERIFYNG_QUESTIONS } from "@/constants/verifyng";

export const metadata: Metadata = {
  title: { absolute: "VerifyNG: one identity check for banks, schools and licences" },
  description:
    "VerifyNG compares a live photo with your government ID, then gives you a token as proof. Coming soon.",
};

export default function VerifyngPage() {
  return (
    <>
      <VerifyngHero />
      <Steps />
      <Audiences />
      <Questions title="Questions people ask first" items={VERIFYNG_QUESTIONS} />
      <FormSection
        id="waitlist"
        title="Be first to use VerifyNG"
        text="Leave your details and we’ll write when it’s ready. Organisations and partners can use the same form."
      >
        <WaitlistForm />
      </FormSection>
    </>
  );
}
