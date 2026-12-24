import Link from "next/link";
import type { TextLinkProps } from "@/types";
import { cn } from "@/utils/cn";

/** A second, quieter action beside a button or under a paragraph. */
export function TextLink({ className, ...props }: TextLinkProps) {
  return (
    <Link className={cn("inline-block py-2.5 font-semibold underline underline-offset-5", className)} {...props} />
  );
}
