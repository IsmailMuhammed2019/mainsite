import type { Metadata } from "next";
import { ClosingSection, Questions } from "@/components/sections";
import { ServiceRow, ServicesHero } from "@/components/services";
import { Section } from "@/components/ui";
import { SERVICE_QUESTIONS, SERVICES } from "@/constants/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Big data analysis, predictive analysis, machine learning, and data security and governance.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />

      <Section tone="white" className="py-26">
        <div className="flex flex-col gap-6">
          {SERVICES.map((service, index) => (
            <ServiceRow key={service.id} service={service} index={index} />
          ))}
        </div>
      </Section>

      <Questions title="Questions we hear a lot" items={SERVICE_QUESTIONS} />

      <ClosingSection
        title="Have a problem in mind?"
        text="Describe it in a few lines. We’ll tell you whether data or AI is likely to help."
        action={{ label: "Talk to us", href: "/contact" }}
      />
    </>
  );
}
