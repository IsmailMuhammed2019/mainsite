import { Section } from "@/components/ui";
import { VERIFYNG_STEPS } from "@/constants/verifyng";
import { StepDrawing } from "./step-drawing";

export function Steps() {
  return (
    <Section id="how" tone="white" className="py-24">
      <h2 className="mb-14 max-w-[17em] font-wide text-heading font-bold text-balance">
        Three steps, and the person holding the ID is proven to be its owner
      </h2>
      <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,290px),1fr))] gap-12">
        {VERIFYNG_STEPS.map((step) => (
          <li key={step.id} className="flex flex-col gap-3.5">
            <StepDrawing id={step.id} />
            <h3 className="mt-2 text-row-title font-bold">{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
