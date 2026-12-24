import { HomeContactForm } from "@/components/forms";
import { HomeHero, ProductRow, TeamPreview } from "@/components/home";
import { FormSection } from "@/components/sections";
import { RuledRows, Section, TextLink } from "@/components/ui";
import { PRODUCTS } from "@/constants/products";
import { SERVICES } from "@/constants/services";

const SERVICE_ROWS = SERVICES.map(({ title, summary }) => ({ title, text: summary }));

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <Section id="products" tone="white" className="pt-24 pb-14">
        <h2 className="mb-4 font-wide text-heading font-bold">Our products</h2>
        {PRODUCTS.map((product) => (
          <ProductRow key={product.id} product={product} />
        ))}
      </Section>

      <Section id="services" className="columns-split gap-x-22 gap-y-12 py-26">
        <div className="flex flex-col items-start gap-5">
          <h2 className="font-wide text-heading font-bold text-balance">
            We also build AI and data systems for businesses
          </h2>
          <p className="max-w-[28em] text-body-large">
            Our apps are products we own. For clients, we take the questions they can’t answer from a spreadsheet and
            build the system that answers them.
          </p>
          <TextLink href="/services">See our services</TextLink>
        </div>
        <RuledRows rows={SERVICE_ROWS} />
      </Section>

      <TeamPreview />

      <FormSection
        id="contact"
        title="Tell us what you need"
        text="Ask about a product, start a project or suggest a partnership. A few lines is enough, and you don’t need a technical brief."
      >
        <HomeContactForm />
      </FormSection>
    </>
  );
}
