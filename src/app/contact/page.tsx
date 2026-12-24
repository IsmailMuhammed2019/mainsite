import type { Metadata } from "next";
import { ContactForm } from "@/components/forms";
import { LargeRosette } from "@/components/patterns";
import { InkHero, NextSteps, Questions } from "@/components/sections";
import { SERVICE_QUESTIONS } from "@/constants/services";
import { CONTACT_DETAILS, REPLY_TIME } from "@/constants/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project, ask about a product or suggest a partnership.",
};

export default function ContactPage() {
  return (
    <>
      <InkHero>
        <LargeRosette className="-top-60 -right-70 size-250 text-violet-border" />
        <div className="page-width relative grid items-start gap-x-16 gap-y-12 py-20 tablet:grid-cols-2">
          <div className="flex flex-col gap-6.5">
            <h1 className="animate-rise font-wide text-display font-bold text-balance">Tell us what you need</h1>
            <p className="max-w-[26em] animate-rise text-lead text-lilac-pale [animation-delay:120ms]">
              A few lines is enough. We read every message and reply by email{REPLY_TIME && ` within ${REPLY_TIME}`}.
            </p>
            <NextSteps />
            <dl className="mt-3 flex flex-col gap-5">
              {CONTACT_DETAILS.map((detail) => (
                <div key={detail.label}>
                  <dt className="text-lilac-pale">{detail.label}</dt>
                  <dd className="text-row-title font-bold break-words">
                    {detail.href ? (
                      <a href={detail.href} className="text-white underline underline-offset-5 hover:text-lilac-pale">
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
      </InkHero>
      <Questions title="Questions we hear a lot" items={SERVICE_QUESTIONS} />
    </>
  );
}
