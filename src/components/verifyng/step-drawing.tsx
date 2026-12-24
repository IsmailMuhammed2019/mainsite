import { PatternPath } from "@/components/patterns";
import { PatternName, StepId } from "@/types";
import type { StepDrawingProps } from "@/types";

export function StepDrawing({ id }: StepDrawingProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 190" className="h-auto w-full rounded-control bg-mist">
      {id === StepId.LivePhoto && (
        <g fill="none" className="stroke-violet" strokeWidth={3} strokeLinecap="round">
          <path d="M102 60 V36 H126 M194 36 H218 V60 M218 130 V154 H194 M126 154 H102 V130" />
          <ellipse cx={160} cy={84} rx={25} ry={30} />
          <path d="M118 146 C122 118 198 118 202 146" />
        </g>
      )}
      {id === StepId.MatchId && (
        <>
          <g fill="none" className="stroke-violet" strokeWidth={3} strokeLinecap="round">
            <rect x={62} y={36} width={196} height={120} rx={10} />
            <circle cx={108} cy={82} r={14} />
            <path d="M84 124 C86 104 130 104 132 124 M156 72 H232 M156 94 H214 M156 116 H226" />
          </g>
          <path
            d="M40 96 H280"
            className="stroke-verified"
            strokeWidth={3}
            strokeDasharray="2 9"
            strokeLinecap="round"
          />
        </>
      )}
      {id === StepId.ShareToken && (
        <>
          <g transform="translate(160 95) scale(0.52)">
            <PatternPath name={PatternName.RosetteSmall} className="stroke-violet" strokeWidth={1.3} />
          </g>
          <circle cx={160} cy={95} r={29} className="fill-verified" />
          <path
            d="M147 95 L157 106 L175 85"
            fill="none"
            stroke="#fff"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}
