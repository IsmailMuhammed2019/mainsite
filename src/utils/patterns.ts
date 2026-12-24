import { PatternName, ProductId } from "@/types";
import type { RosetteBands } from "@/types";

function rosette(bands: RosetteBands): string {
  let d = "";
  for (const [radius, height, waves, lines] of bands) {
    for (let line = 0; line < lines; line++) {
      for (let degree = 0; degree <= 360; degree++) {
        const angle = (degree * Math.PI) / 180;
        const r = radius + height * Math.sin(waves * angle + (line / lines) * Math.PI * 2);
        d += `${degree ? "L" : "M"}${(r * Math.cos(angle)).toFixed(1)} ${(r * Math.sin(angle)).toFixed(1)}`;
      }
    }
  }
  return d;
}

function waveBand(): string {
  let d = "";
  for (let line = 0; line < 9; line++) {
    for (let x = 0; x <= 1440; x += 8) {
      const y = 30 + 24 * Math.sin(x / 46 + line * 0.35) * Math.cos(x / 230 + line * 0.2);
      d += `${x ? "L" : "M"}${x} ${y.toFixed(1)}`;
    }
  }
  return d;
}

/** Messy lines on the left that settle into even ones on the right. */
function tangleToOrder(): string {
  let d = "";
  for (let line = 0; line < 24; line++) {
    for (let x = 0; x <= 1440; x += 10) {
      const progress = Math.min(1, Math.max(0, (x - 260) / 760));
      const eased = progress * progress * (3 - 2 * progress);
      const wild =
        150 + 62 * Math.sin(x / (58 + line * 2.1) + line * 1.9) + 48 * Math.sin(x / (97 - line * 1.3) + line * 0.8);
      d += `${x ? "L" : "M"}${x} ${(wild * (1 - eased) + (35 + line * 10) * eased).toFixed(1)}`;
    }
  }
  return d;
}

/** A product's own bands. Change the waves and lines to make a new one. */
export function productBands(waves: number, lines = 12): RosetteBands {
  return [
    [124, 30, waves, lines],
    [84, 14, waves * 2, Math.max(4, Math.round(lines / 2))],
  ];
}

export const LARGE_ROSETTE: RosetteBands = [
  [440, 52, 18, 12],
  [345, 62, 12, 14],
  [235, 58, 9, 12],
];

export const PRODUCT_BANDS: Record<ProductId, RosetteBands> = {
  [ProductId.Verifyng]: productBands(12),
  [ProductId.AppTwo]: [
    [124, 30, 7, 14],
    [84, 14, 14, 8],
  ],
  [ProductId.AppThree]: [
    [124, 30, 20, 8],
    [84, 14, 30, 5],
  ],
};

const PATTERNS: Record<PatternName, () => string> = {
  [PatternName.RosetteLarge]: () => rosette(LARGE_ROSETTE),
  [PatternName.RosetteSmall]: () =>
    rosette([
      [122, 30, 12, 8],
      [78, 16, 12, 5],
    ]),
  [PatternName.Ring]: () =>
    rosette([
      [124, 30, 16, 9],
      [84, 14, 24, 5],
    ]),
  [PatternName.Verifyng]: () => rosette(PRODUCT_BANDS[ProductId.Verifyng]),
  [PatternName.ProductTwo]: () => rosette(PRODUCT_BANDS[ProductId.AppTwo]),
  [PatternName.ProductThree]: () => rosette(PRODUCT_BANDS[ProductId.AppThree]),
  [PatternName.WaveBand]: waveBand,
  [PatternName.TangleToOrder]: tangleToOrder,
};

const cache = new Map<PatternName, string>();

export function getPattern(name: PatternName): string {
  const cached = cache.get(name);
  if (cached) return cached;
  const path = PATTERNS[name]();
  cache.set(name, path);
  return path;
}
