import type { WithChildren } from "@/types";

/** The dark, softly lit opening of a page. */
export function InkHero({ children }: WithChildren) {
  return (
    <section className="on-dark relative overflow-hidden bg-ink bg-[radial-gradient(ellipse_at_78%_38%,var(--color-violet),transparent_62%)] text-white">
      {children}
    </section>
  );
}
