import type { Metadata } from "next";
import { ButtonLink, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Section className="flex flex-col items-start gap-6.5 pt-21 pb-26">
      <h1 className="font-wide text-display font-bold text-balance">We can’t find that page</h1>
      <p className="max-w-122.5 text-lead">It may have moved, or the address may be mistyped.</p>
      <ButtonLink href="/">Go to the homepage</ButtonLink>
    </Section>
  );
}
