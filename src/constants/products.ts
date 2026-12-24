import { PatternName, ProductId } from "@/types";
import type { Product } from "@/types";
import { isPlaceholder } from "@/utils/placeholder";

/** The colours, patterns and icons of the second and third apps are temporary. */
const ALL_PRODUCTS: Product[] = [
  {
    id: ProductId.Verifyng,
    name: "VerifyNG",
    description:
      "One identity check for banks, schools and licences. VerifyNG compares a live photo with your government ID in seconds, then gives you a token as proof.",
    tagline: "One identity check for banks, schools and licences",
    status: "Coming soon to iPhone and Android",
    pattern: PatternName.Verifyng,
    colorOnInk: "var(--color-verified-on-ink)",
    colorOnLight: "var(--color-verified)",
    link: { label: "See how VerifyNG works", href: "/verifyng" },
  },
  {
    id: ProductId.AppTwo,
    name: "[APP 2 NAME]",
    description: "[WHO IT IS FOR, AND WHAT IT HELPS THEM DO]",
    tagline: "[WHAT IT HELPS PEOPLE DO]",
    status: "Coming soon",
    pattern: PatternName.ProductTwo,
    colorOnInk: "var(--color-product-two-on-ink)",
    colorOnLight: "var(--color-product-two)",
  },
  {
    id: ProductId.AppThree,
    name: "[APP 3 NAME]",
    description: "[WHO IT IS FOR, AND WHAT IT HELPS THEM DO]",
    tagline: "[WHAT IT HELPS PEOPLE DO]",
    status: "Coming soon",
    pattern: PatternName.ProductThree,
    colorOnInk: "var(--color-product-three-on-ink)",
    colorOnLight: "var(--color-product-three)",
  },
];

/** An app appears across the site as soon as it has a real name. */
export const PRODUCTS = ALL_PRODUCTS.filter(({ name }) => !isPlaceholder(name));
