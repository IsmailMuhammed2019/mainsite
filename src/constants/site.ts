import type { ContactDetail, NavLink } from "@/types";
import { isPlaceholder } from "@/utils/placeholder";

export const SITE_NAME = "Quantum Space Dynamics";
export const CONTACT_EMAIL = "contact@qsdynamics.com";

export const NAV_LINKS: NavLink[] = [
  { label: "Products", href: "/#products" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
];

export const FOOTER_LINKS: NavLink[] = [...NAV_LINKS, { label: "Contact", href: "/contact" }];

/** Text in [SQUARE BRACKETS] anywhere in src/constants is waiting for real details. */
const ALL_LEGAL_LINKS: NavLink[] = [
  { label: "Privacy policy", href: "[PRIVACY POLICY LINK]" },
  { label: "Terms", href: "[TERMS LINK]" },
];

export const LEGAL_LINKS = ALL_LEGAL_LINKS.filter(({ href }) => !isPlaceholder(href));

/** Contact details appear as soon as their real values replace the brackets. */
const REPLY = "[REPLY TIME]";
export const REPLY_TIME = isPlaceholder(REPLY) ? undefined : REPLY;

const ALL_DETAILS: ContactDetail[] = [
  { label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { label: "Phone", value: "[PHONE NUMBER]" },
  { label: "Office", value: "[STREET ADDRESS, CITY]" },
  { label: "Hours", value: "[OPENING HOURS]" },
];

export const CONTACT_DETAILS = ALL_DETAILS.filter(({ value }) => !isPlaceholder(value));
