import { WaveBand } from "@/components/patterns";
import type { QuoteBandProps } from "@/types";

/** For one real quote, used with the speaker's permission. */
export function QuoteBand({ quote }: QuoteBandProps) {
  return (
    <section className="bg-violet text-white">
      <WaveBand />
      <figure className="page-width pt-18 pb-23">
        <blockquote className="max-w-[20em] font-wide text-quote font-semibold">{quote.text}</blockquote>
        <figcaption className="mt-6">{quote.attribution}</figcaption>
      </figure>
    </section>
  );
}
