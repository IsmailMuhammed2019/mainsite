import { WaitlistEmailForm } from "@/components/forms";
import { LargeRosette } from "@/components/patterns";
import { InkHero } from "@/components/sections";
import { IdentityCheck } from "./identity-check";

export function VerifyngHero() {
  return (
    <InkHero>
      <div className="page-width relative columns-split items-center gap-16 pt-21 pb-26">
        <div className="relative z-1 flex flex-col gap-6.5">
          <h1 className="animate-rise font-wide text-display font-bold text-balance">
            One identity check for banks, schools and licences
          </h1>
          <p className="max-w-122.5 animate-rise text-lead text-lilac-pale [animation-delay:120ms]">
            VerifyNG compares a live photo with your government ID in seconds, then gives you a token as proof. It is
            built by Quantum Space Dynamics and is coming soon to iPhone and Android.
          </p>
          <WaitlistEmailForm />
        </div>
        <div className="relative w-full max-w-130 justify-self-center">
          <LargeRosette className="top-[calc(50%-var(--spacing)*112.5)] left-[calc(50%-var(--spacing)*88.75)] size-225 text-violet-border" />
          <IdentityCheck />
        </div>
      </div>
    </InkHero>
  );
}
