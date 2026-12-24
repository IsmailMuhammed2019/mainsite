import { WaveBand } from "@/components/patterns";
import { TextLink } from "@/components/ui";
import { PROMISES } from "@/constants/about";
import type { PromisesProps } from "@/types";

export function Promises({ link }: PromisesProps) {
  return (
    <section className="on-dark bg-violet text-white">
      <WaveBand />
      <div className="page-width reveal-children pt-16 pb-23">
        <h2 className="mb-14 max-w-[14em] font-wide text-closing font-bold text-balance">
          What you can expect from us
        </h2>
        <div className="grid gap-x-12 gap-y-10 tablet:grid-cols-3">
          {PROMISES.map((promise) => (
            <div key={promise.title} className="border-t-2 border-lilac pt-6">
              <h3 className="mb-3 font-wide text-name font-bold text-balance">{promise.title}</h3>
              <p className="text-body-large">{promise.text}</p>
            </div>
          ))}
        </div>
        {link && (
          <TextLink href={link.href} className="mt-10 text-white hover:text-lilac-pale">
            {link.label}
          </TextLink>
        )}
      </div>
    </section>
  );
}
