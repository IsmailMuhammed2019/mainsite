import type { Metadata } from "next";
import { AboutHero, OurWork, QuoteBand, Team } from "@/components/about";
import { ClosingSection, Promises } from "@/components/sections";
import { TEAM_QUOTE } from "@/constants/about";

export const metadata: Metadata = {
  title: "About",
  description: "The team behind Quantum Space Dynamics, and what we are building.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      {TEAM_QUOTE && <QuoteBand quote={TEAM_QUOTE} />}
      <OurWork />
      <Team />
      <Promises />
      <ClosingSection
        title="Work with us"
        text="Bring us a project, try a product early or suggest a partnership."
        action={{ label: "Talk to us", href: "/contact" }}
      />
    </>
  );
}
