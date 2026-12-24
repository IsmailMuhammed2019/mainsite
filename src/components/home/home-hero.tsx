import { LargeRosette, PatternPath } from "@/components/patterns";
import { ButtonLink, ProductDot, TextLink } from "@/components/ui";
import { PRODUCTS } from "@/constants/products";

/** Where each product's pattern sits, in the same order as PRODUCTS. */
const POSITIONS = ["translate(230 114) scale(0.7)", "translate(148 254) scale(0.7)", "translate(312 254) scale(0.7)"];

export function HomeHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="page-width relative columns-split items-center gap-16 pt-21 pb-26">
        <div className="relative z-1 flex flex-col gap-6.5">
          <h1 className="font-wide text-display font-bold text-balance">
            We build AI apps, and the data systems behind them
          </h1>
          <p className="max-w-122.5 text-lead">
            Quantum Space Dynamics makes its own products for everyday problems, starting with proving who you are. We
            also build AI and data systems for other businesses.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href="#products">See our products</ButtonLink>
            <TextLink href="/contact">Talk to us about a project</TextLink>
          </div>
        </div>

        <div className="relative w-full max-w-130 justify-self-center">
          <LargeRosette className="top-[calc(50%-450px)] left-[calc(50%-355px)] size-225 text-violet-line" />
          <div className="on-dark relative flex flex-col gap-5.5 rounded-panel bg-ink p-7 text-white">
            <svg
              role="img"
              aria-label="Three interlocking line patterns, one for each product"
              viewBox="0 0 460 372"
              className="h-auto w-full"
            >
              {PRODUCTS.map((product, index) => (
                <g key={product.id} transform={POSITIONS[index]}>
                  <PatternPath name={product.pattern} stroke={product.colorOnInk} strokeWidth={1} />
                </g>
              ))}
            </svg>
            <ul className="border-t border-violet-soft">
              {PRODUCTS.map((product) => (
                <li key={product.id} className="border-b border-violet-soft">
                  <a
                    href={`#${product.id}`}
                    className="flex items-center gap-3.5 py-3 text-[19px] font-semibold text-white hover:text-lilac-pale"
                  >
                    <ProductDot color={product.colorOnInk} />
                    {product.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
