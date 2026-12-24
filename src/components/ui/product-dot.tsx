import type { ProductDotProps } from "@/types";

export function ProductDot({ color }: ProductDotProps) {
  return <span aria-hidden="true" className="size-3.5 shrink-0 rounded-full" style={{ backgroundColor: color }} />;
}
