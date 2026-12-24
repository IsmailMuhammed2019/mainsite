import { LargeRosette } from "@/components/patterns";
import { InkHero } from "@/components/sections";
import { Section } from "@/components/ui";
import { TEAM } from "@/constants/about";
import { PersonCard } from "./person-card";

export function AboutHero() {
  return (
    <>
      <InkHero>
        <LargeRosette className="-top-82.5 -right-82.5 size-250 text-violet-border" />
        <div className="page-width relative py-26">
          <h1 className="animate-rise max-w-[10em] font-wide text-display font-bold text-balance">
            AI should work for everyone, not just the experts
          </h1>
          <p className="mt-6.5 max-w-122.5 animate-rise text-lead text-lilac-pale [animation-delay:120ms]">
            Quantum Space Dynamics builds AI products for everyday problems, and data systems for businesses that want
            to work smarter.
          </p>
        </div>
      </InkHero>
      <Section className="py-26">
        <h2 className="mb-9 font-wide text-heading font-bold">Meet the team</h2>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-7">
          {TEAM.map((member) => (
            <PersonCard key={member.id} member={member} />
          ))}
        </ul>
      </Section>
    </>
  );
}
