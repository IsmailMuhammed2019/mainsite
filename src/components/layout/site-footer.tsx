import Link from "next/link";
import { MotionToggle } from "@/components/ui";
import { CONTACT_EMAIL, FOOTER_LINKS, LEGAL_LINKS, SITE_NAME } from "@/constants/site";

export function SiteFooter() {
  return (
    <footer className="bg-white">
      <div className="page-width flex flex-wrap justify-between gap-x-10 gap-y-5 py-10 text-label">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-1">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="py-2.5 underline">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-wrap gap-x-7 gap-y-1 *:py-2.5">
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
            {CONTACT_EMAIL}
          </a>
          {LEGAL_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="underline">
              {link.label}
            </a>
          ))}
          <MotionToggle />
          <span>© 2026 {SITE_NAME}</span>
        </div>
      </div>
    </footer>
  );
}
