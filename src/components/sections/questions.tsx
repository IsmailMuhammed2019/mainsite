import { Section } from "@/components/ui";
import type { QuestionsProps } from "@/types";

/** Questions that open to show an answer. The first starts open. */
export function Questions({ title, items }: QuestionsProps) {
  return (
    <Section id="questions" className="columns-split gap-x-22 gap-y-12 py-26">
      <h2 className="font-wide text-heading font-bold text-balance">{title}</h2>
      <div className="border-t-2 border-violet">
        {items.map((item, index) => (
          <details key={item.question} open={index === 0} className="group border-b border-lilac-divider">
            <summary className="flex list-none justify-between gap-5 py-5 text-question font-semibold">
              {item.question}
              <span
                aria-hidden="true"
                className="text-name leading-none font-normal transition-[rotate] duration-240 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="pr-10 pb-6">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
