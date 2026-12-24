import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SITE_NAME } from "@/constants/site";
import type { WithChildren } from "@/types";
import { cn } from "@/utils/cn";
import { archivo, archivoWide } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: `${SITE_NAME}: AI apps and data systems`, template: `%s: ${SITE_NAME}` },
  description:
    "Quantum Space Dynamics builds AI products for everyday problems, and AI and data systems for businesses.",
};

export default function RootLayout({ children }: WithChildren) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth" className={cn(archivo.variable, archivoWide.variable)}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
