import { HomeContactForm } from "@/components/forms";
import { HomeHero, ProductSlider, ServiceExplorer } from "@/components/home";
import { FormSection, NextSteps, Promises } from "@/components/sections";
import { Section, TextLink } from "@/components/ui";
import { PRODUCTS } from "@/constants/products";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <Section id="products" className="py-26">
        <h2 className="mb-10 font-wide text-heading font-bold">
          {PRODUCTS.length > 1 ? "Our products" : "Our first product"}
        </h2>
        <ProductSlider />
      </Section>

      <Section id="services" tone="white" className="py-26">
        <h2 className="max-w-[16em] font-wide text-heading font-bold text-balance">
          We also build AI and data systems for businesses
        </h2>
        <p className="mt-5 mb-12 max-w-[34em] text-body-large">
          Our apps are products we own. For clients, we take the questions they can’t answer from a spreadsheet and
          build the system that answers them.
        </p>
        <ServiceExplorer />
        <TextLink href="/services" className="mt-8">
          See our services
        </TextLink>
      </Section>

      <Promises link={{ label: "Meet the team", href: "/about" }} />

      <FormSection
        id="contact"
        title="Tell us what you need"
        text="Ask about a product, start a project or suggest a partnership. A few lines is enough, and you don’t need a technical brief."
        aside={<NextSteps />}
      >
        <HomeContactForm />
      </FormSection>
    </>
  );
}
