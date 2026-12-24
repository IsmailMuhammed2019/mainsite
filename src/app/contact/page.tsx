import type { Metadata } from "next";
import { ContactForm } from "@/components/forms";
import { LargeRosette } from "@/components/patterns";
import { CONTACT_DETAILS, REPLY_TIME } from "@/constants/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project, ask about a product or suggest a partnership.",
};

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden">
      <LargeRosette className="-bottom-160 -left-117.5 size-250 text-violet-line" />
      <div className="page-width relative columns-split items-start gap-x-22 gap-y-14 pt-21 pb-30">
        <div className="flex flex-col gap-6.5">
          <h1 className="font-wide text-display font-bold text-balance">Tell us what you need</h1>
          <p className="max-w-[26em] text-lead">
            A few lines is enough. We read every message and reply by email within {REPLY_TIME}.
          </p>
          <dl className="mt-2.5 max-w-130 border-t-2 border-violet bg-mist">
            {CONTACT_DETAILS.map((detail) => (
              <div key={detail.label} className="flex flex-wrap gap-x-5 gap-y-1 border-b border-lilac-divider py-4.5">
                <dt className="flex-[0_0_90px] font-semibold">{detail.label}</dt>
                <dd className="flex-[1_1_220px]">
                  {detail.href ? (
                    <a href={detail.href} className="underline">
                      {detail.value}
                    </a>
                  ) : (
                    detail.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
