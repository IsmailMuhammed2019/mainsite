import { PhotoSpace, Section, TextLink } from "@/components/ui";
import { TEAM } from "@/constants/about";

export function TeamPreview() {
  return (
    <Section id="about" tone="white" className="columns-split items-center gap-x-22 gap-y-12 py-24">
      <div className="flex flex-col items-start gap-5">
        <h2 className="font-wide text-heading font-bold text-balance">The people behind the work</h2>
        <p className="max-w-[28em] text-body-large">
          Our team brings 10 years of experience in AI and big data to our own products and to the systems we build for
          clients.
        </p>
        <TextLink href="/about">Meet the team</TextLink>
      </div>
      <ul className="grid grid-cols-3 gap-4.5">
        {TEAM.map((member) => (
          <li key={member.id}>
            <PhotoSpace src={member.photo} alt="" className="rounded-control bg-photo-space-light" />
            <p className="mt-3 leading-[1.3] font-bold">{member.name}</p>
            <p className="mt-0.5 text-label leading-[1.35]">{member.role}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
