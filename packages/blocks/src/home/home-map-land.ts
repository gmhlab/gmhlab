import { DOT_LEFT, DOT_ROWS, DOT_STEP, DOT_TOP } from "./home-map-dots";

/**
 * The generated dots, decoded once and shared by the two things that draw
 * them: the still map in the server's HTML and the canvas that takes over
 * from it. Both frame the world by `frame`, which is why the hand-over does
 * not move a dot.
 */
export type MapLand = {
  x: number[];
  y: number[];
  /** 0, 1 or 2: how close the camera has to be for a dot to show. */
  level: number[];
  /** ISO 3166-1 alpha-2, or XX. */
  code: string[];
  step: number;
  frame: { x0: number; x1: number; y0: number; y1: number };
};

let decoded: MapLand | undefined;

export function mapLand(): MapLand {
  if (decoded) return decoded;
  const x: number[] = [];
  const y: number[] = [];
  const level: number[] = [];
  const code: string[] = [];
  DOT_ROWS.split("|").forEach((line, row) => {
    let col = 0;
    for (const [, country, run] of line.matchAll(/(-|[A-Z]{2})(\d+)/g)) {
      for (let n = Number(run); n > 0; n--, col++) {
        if (country === "-") continue;
        x.push(DOT_LEFT + (col + (row % 2) / 2) * DOT_STEP);
        y.push(DOT_TOP + (row * DOT_STEP * Math.sqrt(3)) / 2);
        // Every other dot both ways is itself a hexagonal grid, twice as wide.
        const slant = col - (row >> 1);
        const on = (every: number) => row % every === 0 && slant % every === 0;
        level.push(on(4) ? 0 : on(2) ? 1 : 2);
        code.push(country);
      }
    }
  });
  // The frame for the whole world is its land mass. A few islets in the far
  // Pacific would otherwise shrink everything else to fit themselves in; they
  // are still drawn, just past the frame's edge.
  const middle = (values: number[]) => {
    const sorted = [...values].sort((a, b) => a - b);
    const at = (q: number) => sorted[Math.floor((sorted.length - 1) * q)];
    return [at(0.004), at(0.996)] as const;
  };
  const [x0, x1] = middle(x);
  const [y0, y1] = middle(y);
  decoded = { x, y, level, code, step: DOT_STEP, frame: { x0, x1, y0, y1 } };
  return decoded;
}

/** The still map's units: thousandths of a globe radius, so whole numbers do. */
export const STILL_SCALE = 1000;

/**
 * The resting world as one small SVG path: each unbroken run of dots is a
 * line, and a dash of no length with round caps turns the line back into dots.
 */
export function stillMap() {
  const { x, y, level, step, frame } = mapLand();
  const gap = step * 4;
  let path = "";
  let start = 0;
  let last = -1;
  const close = () => {
    if (last < 0) return;
    // A hair past the last dot, so its dash is never rounded away.
    const run = Math.round((x[last] - x[start]) * STILL_SCALE) + 2;
    path += `M${Math.round(x[start] * STILL_SCALE)} ${Math.round(y[start] * STILL_SCALE)}h${run}`;
  };
  for (let i = 0; i < x.length; i++) {
    if (level[i] !== 0) continue;
    if (last >= 0 && y[i] === y[last] && x[i] - x[last] < gap * 1.5) {
      last = i;
      continue;
    }
    close();
    start = last = i;
  }
  close();
  const px = (n: number) => Math.round(n * STILL_SCALE * 100) / 100;
  return {
    path,
    viewBox: [frame.x0, frame.y0, frame.x1 - frame.x0, frame.y1 - frame.y0].map(px).join(" "),
    dash: `0 ${px(gap)}`,
    width: px(gap * 0.6),
  };
}
