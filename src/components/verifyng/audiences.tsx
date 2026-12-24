import { WaveBand } from "@/components/patterns";
import { TextLink } from "@/components/ui";

const AUDIENCES = [
  {
    title: "If you’re being verified",
    text: "Prove who you are from your phone. The same app works whether you’re opening an account, enrolling at a school or applying for a licence.",
    action: "Join the waitlist",
  },
  {
    title: "If you’re the one checking",
    text: "Know that the customer, student or applicant in front of you is real before you go ahead, without handling their documents by hand.",
    action: "Talk to us about your organisation",
  },
];

export function Audiences() {
  return (
    <section className="on-dark bg-violet text-white">
      <WaveBand />
      <div className="page-width columns-split gap-x-22 gap-y-14 pt-18 pb-23">
        {AUDIENCES.map((audience) => (
          <div key={audience.title} className="flex flex-col items-start gap-4">
            <h2 className="font-wide text-subheading font-bold">{audience.title}</h2>
            <p className="max-w-[30em] text-body-large">{audience.text}</p>
            <TextLink href="#waitlist" className="text-white hover:text-lilac-pale">
              {audience.action}
            </TextLink>
          </div>
        ))}
      </div>
    </section>
  );
}
