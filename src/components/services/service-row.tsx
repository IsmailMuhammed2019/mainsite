import { WhenSeen } from "@/components/ui";
import type { ServiceRowProps } from "@/types";
import { ServiceDrawing } from "./service-drawing";

export function ServiceRow({ service }: ServiceRowProps) {
  return (
    <article
      id={service.id}
      className="columns-split items-center gap-x-22 gap-y-9 border-lilac-pale py-16 not-first-of-type:border-t"
    >
      <WhenSeen className="on-dark flex flex-col items-center gap-4 rounded-panel bg-ink p-7 text-white">
        <ServiceDrawing id={service.id} />
      </WhenSeen>
      <div className="flex flex-col items-start gap-4">
        <h2 className="font-wide text-subheading font-bold">{service.title}</h2>
        <p className="max-w-[30em] text-body-large">{service.description}</p>
        <p className="mt-2 font-semibold">Useful when</p>
        <ul className="flex list-disc flex-col gap-1.5 pl-5">
          {service.usefulWhen.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
