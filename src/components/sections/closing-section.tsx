import { LargeRosette } from "@/components/patterns";
import { ButtonLink } from "@/components/ui";
import type { ClosingSectionProps } from "@/types";

/** The dark section before the footer that invites people to act. */
export function ClosingSection({ title, text, action }: ClosingSectionProps) {
  return (
    <section className="on-dark relative overflow-hidden bg-ink text-white">
      <LargeRosette className="-top-22.5 left-[max(calc(100%-var(--spacing)*150),calc(var(--spacing)*155))] size-190 text-violet-border" />
      <div className="page-width relative flex flex-col items-start gap-5.5 py-26">
        <h2 className="max-w-[11em] font-wide text-closing font-bold text-balance">{title}</h2>
        <p className="max-w-[27em] text-body-large">{text}</p>
        <ButtonLink variant="light" href={action.href}>
          {action.label}
        </ButtonLink>
      </div>
    </section>
  );
}
