import type { RuledRowsProps } from "@/types";

/** Short points separated by lines. */
export function RuledRows({ rows }: RuledRowsProps) {
  return (
    <div className="border-t-2 border-violet">
      {rows.map((row) => (
        <div key={row.title} className="border-b border-lilac-divider py-6">
          <h3 className="mb-1.5 text-row-title font-bold">{row.title}</h3>
          <p>{row.text}</p>
        </div>
      ))}
    </div>
  );
}
