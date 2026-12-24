import { LiveRosette } from "@/components/patterns";
import { InkHero } from "@/components/sections";
import { ButtonLink } from "@/components/ui";
import { TEAM } from "@/constants/about";
import { LARGE_ROSETTE } from "@/utils/patterns";
import { isPlaceholder } from "@/utils/placeholder";

const PATTERNS = [LARGE_ROSETTE];

/** Opens with a person: the first member of the team, who is the founder. */
export function AboutHero() {
  const founder = TEAM[0];

  return (
    <InkHero>
      <div className="page-width grid items-center gap-x-16 gap-y-12 py-16 tablet:min-h-[min(calc(var(--spacing)*200),calc(100svh-var(--header-height)))] tablet:grid-cols-2">
        <div className="flex flex-col items-start gap-7">
          <h1 className="animate-rise font-wide text-display font-bold text-balance">
            AI should work for everyone, not just the experts
          </h1>
          <p className="max-w-122.5 animate-rise text-lead text-lilac-pale [animation-delay:120ms]">
            Quantum Space Dynamics builds AI products for everyday problems, and data systems for businesses that want
            to work smarter.
          </p>
          <ButtonLink variant="light" href="/contact" className="animate-rise [animation-delay:240ms]">
            Talk to us
          </ButtonLink>
        </div>

        {founder && (
          <figure className="relative mx-auto flex aspect-square w-full max-w-130 items-center justify-center">
            <div className="absolute inset-0 tablet:-inset-[12%]">
              <LiveRosette patterns={PATTERNS} className="size-full animate-settle text-violet-border" />
            </div>
            <figcaption className="relative max-w-[74%] animate-rise rounded-panel border border-violet-soft bg-violet p-6 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.7)] [animation-delay:300ms] tablet:p-8">
              <p className="font-wide text-name font-bold">{founder.name}</p>
              <p className="text-lilac-pale">{founder.role}</p>
              {!isPlaceholder(founder.bio) && <p className="mt-3">{founder.bio}</p>}
            </figcaption>
          </figure>
        )}
      </div>
    </InkHero>
  );
}
