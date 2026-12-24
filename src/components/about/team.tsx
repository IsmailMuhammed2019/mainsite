import { Section } from "@/components/ui";
import { TEAM } from "@/constants/about";
import { PersonCard } from "./person-card";

/** Appears once there is more than the founder to show. */
export function Team() {
  if (TEAM.length < 2) return null;

  return (
    <Section className="py-26">
      <h2 className="mb-9 font-wide text-heading font-bold">Meet the team</h2>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-7">
        {TEAM.map((member) => (
          <PersonCard key={member.id} member={member} />
        ))}
      </ul>
    </Section>
  );
}
