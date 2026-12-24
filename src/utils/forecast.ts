import type { ForecastPaths } from "@/types";

/** Made-up figures. The chart is labelled "Example data". */
const PAST = [62, 74, 70, 88, 84, 97, 92, 108, 104, 121, 118, 130];

const toY = (value: number) => (246 - value).toFixed(1);

/** SVG paths for the example chart, on a 480 by 270 canvas. */
export function getForecastPaths(months: number): ForecastPaths {
  const upper: string[] = [];
  const middle: string[] = [];
  const lower: string[] = [];
  for (let month = 0; month <= months; month++) {
    const x = 240 + month * 18;
    const mean = 130 + month * 4.2;
    const spread = 15 * Math.sqrt(month);
    upper.push(`${x} ${toY(mean + spread)}`);
    middle.push(`${x} ${toY(mean)}`);
    lower.unshift(`${x} ${toY(mean - spread)}`);
  }
  return {
    past: `M${PAST.map((value, i) => `${(24 + i * 19.636).toFixed(1)} ${toY(value)}`).join("L")}`,
    ahead: `M${middle.join("L")}`,
    range: `M${[...upper, ...lower].join("L")}Z`,
  };
}
