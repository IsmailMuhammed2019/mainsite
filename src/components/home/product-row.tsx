import { PatternPath } from "@/components/patterns";
import { ButtonLink } from "@/components/ui";
import type { ProductRowProps } from "@/types";
import { ProductIcon } from "./product-icon";

export function ProductRow({ product }: ProductRowProps) {
  return (
    <article
      id={product.id}
      className="columns-split items-center gap-x-22 gap-y-9 border-lilac-pale py-14 not-first-of-type:border-t"
    >
      <div className="flex justify-center rounded-panel bg-ink p-7">
        <svg aria-hidden="true" viewBox="-160 -160 320 320" className="h-auto w-full max-w-72.5">
          <PatternPath name={product.pattern} stroke={product.colorOnInk} strokeWidth={0.8} />
          <circle r={60} className="fill-ink" />
          <ProductIcon id={product.id} />
        </svg>
      </div>
      <div className="flex flex-col items-start gap-4">
        <h3 className="font-wide text-subheading font-bold">{product.name}</h3>
        <p className="max-w-[30em] text-body-large">{product.description}</p>
        <p className="font-semibold">{product.status}</p>
        {product.link && <ButtonLink href={product.link.href}>{product.link.label}</ButtonLink>}
      </div>
    </article>
  );
}
