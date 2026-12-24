import { ButtonLink } from "@/components/ui";
import { IdentityStage } from "./identity-stage";

const REASSURANCES = [
  "10 years of experience in AI and big data",
  "No technical brief needed to start",
  "When a simpler answer will do, we’ll say so",
];

export function HomeHero() {
  return (
    <section className="on-dark flex min-h-[min(880px,calc(100svh-77px))] flex-col bg-ink text-white">
      <div className="relative flex flex-1 items-center overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_38%,var(--color-violet),transparent_62%)]"
        />
        <div className="page-width relative">
          <div className="grid items-center gap-x-16 gap-y-10 py-14 tablet:grid-cols-2">
            <div className="flex flex-col items-start gap-7">
              <h1 className="animate-rise font-wide text-[clamp(40px,5.4vw,76px)] leading-[1.02] font-bold tracking-[-0.02em] text-balance">
                We build AI apps, and the data systems behind them
              </h1>
              <p className="max-w-122.5 animate-rise text-lead text-lilac-pale [animation-delay:120ms]">
                Quantum Space Dynamics makes its own products for everyday problems, starting with proving who you are.
                We also build AI and data systems for other businesses.
              </p>
              <div className="flex animate-rise flex-wrap gap-3 [animation-delay:240ms]">
                <ButtonLink variant="light" href="/contact">
                  Talk to us about a project
                </ButtonLink>
                <ButtonLink variant="outline" href="#products">
                  See our products
                </ButtonLink>
              </div>
            </div>
            <IdentityStage />
          </div>
        </div>
      </div>
      <div className="page-width">
        <ul className="grid gap-x-10 gap-y-3 border-t border-violet-soft py-6 font-semibold tablet:grid-cols-3">
          {REASSURANCES.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
