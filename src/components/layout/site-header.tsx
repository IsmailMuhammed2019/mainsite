"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui";
import { NAV_LINKS, SITE_NAME } from "@/constants/site";

export function SiteHeader() {
  const pathname = usePathname();
  // "/#products" belongs to the homepage.
  const isCurrent = (href: string) => href.split("#")[0] === pathname;
  // VerifyNG hasn't launched, so its page asks people to join the waitlist.
  const isVerifyng = pathname === "/verifyng";

  return (
    <header className="sticky top-0 z-20 border-b border-lilac-pale bg-white max-tablet:static">
      <div className="page-width flex flex-wrap items-center justify-between gap-x-5 py-3.5 max-tablet:pb-1.5">
        <Link href="/" className="flex flex-1 items-center gap-3 leading-[1.15] font-bold text-ink tablet:flex-none">
          <Image src="/images/logo.png" alt="" width={40} height={39} className="h-auto w-10" priority />
          <span>{SITE_NAME}</span>
        </Link>
        <nav
          aria-label="Main"
          className="flex gap-6.5 text-label font-medium max-tablet:order-last max-tablet:basis-full max-tablet:pt-3.5 tablet:gap-7.5"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isCurrent(link.href) ? "page" : undefined}
              className="border-b-3 border-transparent py-2.5 transition-colors aria-[current]:border-violet"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <ButtonLink
          size="small"
          href={isVerifyng ? "#waitlist" : "/contact"}
          aria-current={isCurrent("/contact") ? "page" : undefined}
        >
          {isVerifyng ? "Join the waitlist" : "Talk to us"}
        </ButtonLink>
      </div>
    </header>
  );
}
