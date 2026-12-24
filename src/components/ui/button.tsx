import Link from "next/link";
import type { ButtonLinkProps, ButtonProps, ButtonSize, ButtonStyleProps, ButtonVariant } from "@/types";
import { cn } from "@/utils/cn";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-violet text-white hover:bg-ink hover:text-white aria-[current]:bg-ink",
  light: "bg-white text-ink hover:bg-lilac-pale hover:text-ink",
  outline: "border-[1.5px] border-lilac-strong text-white hover:border-white hover:bg-white hover:text-ink",
  send: "bg-verified text-white hover:bg-ink",
};

const SIZES: Record<ButtonSize, string> = {
  regular: "min-h-13 max-w-full text-center px-6 py-3 text-body",
  small: "min-h-11 whitespace-nowrap px-4.5 py-2.5 text-label",
};

function buttonStyles({ variant = "primary", size = "regular", className }: ButtonStyleProps) {
  return cn(
    "inline-flex items-center justify-center rounded-control font-semibold",
    "transition-[scale,background-color,color] active:scale-97",
    "disabled:cursor-wait disabled:opacity-70 disabled:active:scale-100",
    VARIANTS[variant],
    SIZES[size],
    className,
  );
}

export function Button({ variant, size, className, type = "button", isLoading, children, ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, className })}
      disabled={isLoading}
      aria-busy={isLoading}
      {...props}
    >
      {isLoading && (
        <span
          aria-hidden="true"
          className="mr-2.5 size-4.5 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  );
}

export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonStyles({ variant, size, className })} {...props} />;
}
