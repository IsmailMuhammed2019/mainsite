import { PatternPath } from "@/components/patterns";
import { PatternName, ServiceId } from "@/types";
import type { ServiceDrawingProps } from "@/types";
import { ForecastChart } from "./forecast-chart";

const SCATTERED_DOTS =
  "M74 71h0M99 81h0M47 130h0M183 210h0M158 94h0M122 105h0M64 71h0M70 235h0M169 211h0M164 89h0M86 175h0M153 221h0M177 67h0M133 184h0M117 86h0M112 68h0M186 223h0M124 110h0M181 164h0M177 220h0M117 133h0M132 136h0M62 111h0M166 59h0M43 175h0M81 157h0M111 119h0M196 89h0M102 91h0M137 105h0M93 199h0M87 162h0M181 70h0M46 96h0M158 173h0M74 116h0M64 142h0M43 189h0M179 241h0M154 242h0M39 108h0M191 205h0M102 239h0M135 214h0M83 88h0M107 77h0";
const ORDERED_DOTS =
  "M272 248h0M272 224h0M272 200h0M310 248h0M310 224h0M310 200h0M310 176h0M310 152h0M348 248h0M348 224h0M348 200h0M348 176h0M386 248h0M386 224h0M386 200h0M386 176h0M386 152h0M386 128h0M386 104h0M424 248h0M424 224h0M424 200h0M424 176h0M424 152h0M424 128h0M424 104h0M424 80h0";

function DataDrawing() {
  return (
    <svg aria-hidden="true" viewBox="0 0 480 300" className="h-auto w-full">
      <g fill="none" strokeLinecap="round">
        <path d={SCATTERED_DOTS} className="stroke-lilac-strong" strokeWidth={9} />
        <path d={ORDERED_DOTS} stroke="#fff" strokeWidth={15} />
      </g>
    </svg>
  );
}

function MachineLearningDrawing() {
  return (
    <svg aria-hidden="true" viewBox="0 0 480 300" className="h-auto w-full">
      <g fill="none" className="stroke-lilac-strong" strokeWidth={3}>
        <circle cx={52} cy={58} r={13} />
        <rect x={39} y={90} width={26} height={26} />
        <rect x={39} y={136} width={26} height={26} />
        <circle cx={52} cy={195} r={13} />
        <rect x={39} y={228} width={26} height={26} />
        <path d="M80 58 C130 58 130 150 172 150 M80 103 C125 103 130 150 172 150 M80 149 H172 M80 195 C125 195 130 150 172 150 M80 241 C130 241 130 150 172 150 M308 150 C345 150 340 90 376 90 M308 150 C345 150 340 210 376 210" />
      </g>
      <g transform="translate(240 150) scale(0.43)">
        <PatternPath name={PatternName.Ring} stroke="#fff" strokeWidth={1.8} />
      </g>
      <g fill="#fff">
        <circle cx={398} cy={90} r={13} />
        <circle cx={434} cy={90} r={13} />
        <rect x={385} y={197} width={26} height={26} />
        <rect x={421} y={197} width={26} height={26} />
        <rect x={385} y={233} width={26} height={26} />
      </g>
    </svg>
  );
}

function SecurityDrawing() {
  return (
    <svg aria-hidden="true" viewBox="0 0 480 300" className="h-auto w-full">
      <g transform="translate(240 150) scale(0.86)">
        <PatternPath name={PatternName.Ring} className="stroke-lilac-strong" strokeWidth={1} />
      </g>
      <circle cx={240} cy={136} r={17} fill="#fff" />
      <path d="M233 145 L226 186 H254 L247 145 Z" fill="#fff" />
    </svg>
  );
}

export function ServiceDrawing({ id }: ServiceDrawingProps) {
  switch (id) {
    case ServiceId.Data:
      return <DataDrawing />;
    case ServiceId.Predict:
      return <ForecastChart />;
    case ServiceId.MachineLearning:
      return <MachineLearningDrawing />;
    case ServiceId.Security:
      return <SecurityDrawing />;
  }
}
