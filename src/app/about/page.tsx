import type { Metadata } from "next";
import { AboutHero, ProductList, QuoteBand } from "@/components/about";
import { ClosingSection } from "@/components/sections";
import { RuledRows, Section } from "@/components/ui";
import { ORIGIN_STORY, PROMISES, TEAM_QUOTE } from "@/constants/about";

export const metadata: Metadata = {
  title: "About",
  description: "The team behind Quantum Space Dynamics, and what we are building.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />

      <Section tone="white" className="columns-split gap-x-22 gap-y-12 py-24">
        <h2 className="font-wide text-heading font-bold text-balance">How we started</h2>
        <div className="flex flex-col gap-5 text-body-large">
          {ORIGIN_STORY.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <QuoteBand quote={TEAM_QUOTE} />

      <Section className="columns-split gap-x-22 gap-y-12 py-26">
        <h2 className="font-wide text-heading font-bold text-balance">What you can expect from us</h2>
        <RuledRows rows={PROMISES} />
      </Section>

      <ProductList />

      <ClosingSection
        title="Work with us"
        text="Bring us a project, try a product early or suggest a partnership."
        action={{ label: "Talk to us", href: "/contact" }}
      />
    </>
  );
}
