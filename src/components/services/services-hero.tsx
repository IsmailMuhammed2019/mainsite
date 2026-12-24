import { PatternPath } from "@/components/patterns";
import { ButtonLink } from "@/components/ui";
import { PatternName } from "@/types";

export function ServicesHero() {
  return (
    <section>
      <div className="page-width flex flex-col items-start gap-6.5 pt-21 pb-10">
        <h1 className="max-w-[12em] font-wide text-display font-bold text-balance">
          Make sense of the data your business already has
        </h1>
        <p className="max-w-[30em] text-lead">
          Sales records, customer files, sensor logs, spreadsheets. We turn them into systems that show you what is
          happening, warn you about what is coming and take routine work off your team.
        </p>
        <ButtonLink href="/contact">Talk to us about a project</ButtonLink>
      </div>
      <svg
        role="img"
        aria-label="Tangled lines on the left straightening into even, parallel lines on the right"
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
        className="block h-75 w-full"
      >
        <PatternPath
          name={PatternName.TangleToOrder}
          className="stroke-violet"
          strokeWidth={1.4}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </section>
  );
}
