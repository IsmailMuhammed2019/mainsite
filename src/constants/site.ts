import type { ContactDetail, NavLink } from "@/types";

export const SITE_NAME = "Quantum Space Dynamics";
export const CONTACT_EMAIL = "contact@qsdynamics.com";

export const NAV_LINKS: NavLink[] = [
  { label: "Products", href: "/#products" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
];

export const FOOTER_LINKS: NavLink[] = [...NAV_LINKS, { label: "Contact", href: "/contact" }];

/** Text in [SQUARE BRACKETS] anywhere in src/constants is waiting for real details. */
export const LEGAL_PLACEHOLDERS = ["[PRIVACY POLICY LINK]", "[TERMS LINK]"];

export const REPLY_TIME = "[REPLY TIME]";

export const CONTACT_DETAILS: ContactDetail[] = [
  { label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { label: "Phone", value: "[PHONE NUMBER]" },
  { label: "Office", value: "[STREET ADDRESS, CITY]" },
  { label: "Hours", value: "[OPENING HOURS]" },
];
