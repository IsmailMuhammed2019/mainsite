import { LargeRosette } from "@/components/patterns";
import { TEAM } from "@/constants/about";
import { PersonCard } from "./person-card";

export function AboutHero() {
  return (
    <section className="relative overflow-hidden">
      <LargeRosette className="-top-82.5 -right-82.5 size-250 text-violet-line" />
      <div className="page-width relative pt-21 pb-26">
        <h1 className="max-w-[10em] font-wide text-display font-bold text-balance">
          AI should work for everyone, not just the experts
        </h1>
        <p className="mt-6.5 max-w-122.5 text-lead">
          Quantum Space Dynamics builds AI products for everyday problems, and data systems for businesses that want to
          work smarter.
        </p>
        <h2 className="mt-22 mb-9 font-wide text-heading font-bold">Meet the team</h2>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-7">
          {TEAM.map((member) => (
            <PersonCard key={member.id} member={member} />
          ))}
        </ul>
      </div>
    </section>
  );
}
