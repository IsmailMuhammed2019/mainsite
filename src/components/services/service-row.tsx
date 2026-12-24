import type { CSSProperties } from "react";
import { TextLink, WhenSeen } from "@/components/ui";
import type { ServiceRowProps } from "@/types";
import { ServiceDrawing } from "./service-drawing";

/**
 * One service as a full panel. On screens tall enough, each panel stays put
 * while the next slides over it, leaving its top edge showing (.stack-panel).
 */
export function ServiceRow({ service, index }: ServiceRowProps) {
  return (
    <article
      id={service.id}
      style={{ "--index": index } as CSSProperties}
      className="stack-panel on-dark grid items-center gap-x-16 gap-y-10 rounded-panel border border-violet-soft bg-ink bg-[radial-gradient(circle_at_80%_30%,var(--color-violet),transparent_60%)] p-6 text-white shadow-[0_-24px_60px_-24px_rgb(36_18_79/0.6)] tablet:min-h-135 tablet:grid-cols-2 tablet:p-14"
    >
      <div className="flex flex-col items-start gap-5">
        <h2 className="font-wide text-heading font-bold text-balance">{service.title}</h2>
        <p className="max-w-[28em] text-body-large text-lilac-pale">{service.description}</p>
        <div className="mt-2 w-full">
          <p className="mb-3 font-semibold">Useful when</p>
          <ul className="border-t border-violet-soft">
            {service.usefulWhen.map((reason) => (
              <li key={reason} className="border-b border-violet-soft py-3">
                {reason}
              </li>
            ))}
          </ul>
        </div>
        <TextLink href="/contact" className="text-white hover:text-lilac-pale">
          Talk to us about {service.title.toLowerCase()}
        </TextLink>
      </div>
      <WhenSeen className="flex flex-col items-center gap-4 max-tablet:order-first">
        <ServiceDrawing id={service.id} />
      </WhenSeen>
    </article>
  );
}
