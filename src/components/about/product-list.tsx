import Link from "next/link";
import { ProductDot, Section } from "@/components/ui";
import { PRODUCTS } from "@/constants/products";

const ROW = "flex flex-wrap items-center gap-x-4.5 gap-y-2.5 py-6";

export function ProductList() {
  return (
    <Section tone="white" className="py-24">
      <h2 className="mb-10 font-wide text-heading font-bold text-balance">What we’re building</h2>
      <ul className="border-t-2 border-violet">
        {PRODUCTS.map((product) => {
          const content = (
            <>
              <ProductDot color={product.colorOnLight} />
              <span className="flex-[1_1_200px] font-wide text-name font-bold">{product.name}</span>
              <span className="flex-[2_1_320px] text-ink">{product.tagline}</span>
            </>
          );
          return (
            <li key={product.id} className="border-b border-lilac-divider">
              {product.link ? (
                <Link href={product.link.href} className={ROW}>
                  {content}
                </Link>
              ) : (
                <div className={ROW}>{content}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
