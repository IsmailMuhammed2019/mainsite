import { LargeRosette } from "@/components/patterns";
import type { FormSectionProps } from "@/types";

/** A dark closing section with a form beside the headline. */
export function FormSection({ id, title, text, aside, children }: FormSectionProps) {
  return (
    <section id={id} className="on-dark relative overflow-hidden bg-ink text-white">
      {/* Beside the text, never behind it. */}
      {aside ? (
        <LargeRosette className="-top-40 -right-65 size-225 text-violet-border" />
      ) : (
        <LargeRosette hideOnPhone={false} className="-bottom-147.5 -left-100 size-225 text-violet-border" />
      )}
      <div className="page-width relative columns-split gap-x-22 gap-y-14 py-26">
        <div className="flex flex-col gap-5">
          <h2 className="font-wide text-closing font-bold text-balance">{title}</h2>
          <p className="max-w-[26em] text-body-large">{text}</p>
          {aside}
        </div>
        {children}
      </div>
    </section>
  );
}
