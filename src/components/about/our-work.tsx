import { ProductDot, Section, TextLink } from "@/components/ui";
import { ORIGIN_STORY } from "@/constants/about";
import { PRODUCTS } from "@/constants/products";
import { SERVICES } from "@/constants/services";

const PANEL = "on-dark flex flex-col items-start rounded-panel p-7 text-white tablet:min-h-105 tablet:p-10";
const LIST = "mb-6 w-full border-t border-lilac-strong [&>li]:border-b [&>li]:border-lilac-strong [&>li]:py-3.5";

/** How long we have done this, and the two kinds of work it goes into. */
export function OurWork() {
  return (
    <Section tone="white" className="py-26">
      <div className="mb-14 flex flex-wrap items-end gap-x-10 gap-y-4">
        <p
          aria-hidden="true"
          className="font-wide text-[calc(var(--spacing)*56)] leading-[0.76] font-bold tracking-tighter text-violet"
        >
          10
        </p>
        <h2 className="max-w-[13em] font-wide text-heading font-bold text-balance">
          <span className="sr-only">10 </span>years of experience in AI and big data, in two kinds of work
        </h2>
      </div>
      {ORIGIN_STORY && <p className="mb-14 max-w-[34em] text-body-large">{ORIGIN_STORY}</p>}
      <div className="grid gap-6 tablet:grid-cols-2">
        <div className={`${PANEL} bg-violet`}>
          <h3 className="font-wide text-subheading font-bold">Products of our own</h3>
          <p className="mt-4 mb-8 max-w-[26em] text-body-large">
            Apps for everyday problems, starting with proving who you are.
          </p>
          <ul className={`${LIST} tablet:mt-auto`}>
            {PRODUCTS.map((product) => (
              <li key={product.id} className="flex flex-wrap items-center gap-x-3">
                <ProductDot color={product.colorOnInk} />
                <span className="font-semibold">{product.name}</span>
                <span className="basis-full">{product.tagline}</span>
              </li>
            ))}
          </ul>
          <TextLink href="/#products" className="text-white hover:text-lilac-pale">
            See our products
          </TextLink>
        </div>
        <div className={`${PANEL} bg-ink bg-[radial-gradient(circle_at_85%_15%,var(--color-violet),transparent_60%)]`}>
          <h3 className="font-wide text-subheading font-bold">Systems we build for clients</h3>
          <p className="mt-4 mb-8 max-w-[26em] text-body-large">
            We take the questions you can’t answer from a spreadsheet and build the system that answers them.
          </p>
          <ul className={`${LIST} tablet:mt-auto`}>
            {SERVICES.map((service) => (
              <li key={service.id}>{service.title}</li>
            ))}
          </ul>
          <TextLink href="/services" className="text-white hover:text-lilac-pale">
            See our services
          </TextLink>
        </div>
      </div>
    </Section>
  );
}
