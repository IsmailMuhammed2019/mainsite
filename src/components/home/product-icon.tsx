import { ProductId } from "@/types";
import type { ProductIconProps } from "@/types";

/** White line icon for the middle of a product's pattern. */
export function ProductIcon({ id }: ProductIconProps) {
  return (
    <g fill="none" stroke="#fff" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round">
      {id === ProductId.Verifyng && (
        <>
          <circle cy={-14} r={19} />
          <path d="M-35 36 C-32 10 32 10 35 36" />
        </>
      )}
      {id === ProductId.AppTwo && (
        <>
          <path d="M-26 22 L0 -24 L28 18 L-26 22" />
          <circle cx={-26} cy={22} r={8} className="fill-ink" />
          <circle cy={-24} r={8} className="fill-ink" />
          <circle cx={28} cy={18} r={8} className="fill-ink" />
        </>
      )}
      {id === ProductId.AppThree && <path d="M-32 24 L-12 2 L6 12 L32 -22 M14 -22 H32 V-4" />}
    </g>
  );
}
