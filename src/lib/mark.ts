// The Pivot Rule mark: a feasible region with one directed pivot along an edge.
//
// The region is an irregular four-sided polygon with one long rising edge. The
// arrow starts at the lower vertex of that edge and runs part of the way along
// it, so it reads as motion along the edge. The arrow is the dominant element,
// and the region, drawn in a lighter line, supplies context.
//
// This geometry is final (D-026). It was chosen for legibility at masthead and
// favicon size. The masthead, the favicon and the social sharing image are all
// drawn from this one description, on a 32 by 32 grid.

type Point = [number, number];

/** Vertices of the region, in order. The arrow follows the first edge. */
const REGION: Point[] = [
  [4, 27],
  [26, 5],
  [29, 16],
  [21, 28],
];

/** How far along the edge the arrow reaches: 1 would be the whole edge. */
const REACH = 0.64;
/** Stroke widths of the arrow shaft and of the region outline. */
const ARROW_STROKE = 2.25;
const OUTLINE_STROKE = 1;
/** Arrowhead length and half-width, and the radius of the dot at the origin. */
const HEAD_LENGTH = 6.5;
const HEAD_HALF_WIDTH = 3.3;
const ORIGIN_RADIUS = 1.7;

const round = (n: number) => Math.round(n * 100) / 100;
const pt = ([x, y]: Point) => `${round(x)},${round(y)}`;

/** The inner markup of the mark, without the enclosing <svg>. */
function markBody(): string {
  const start = REGION[0]!;
  const corner = REGION[1]!;

  const edge = Math.hypot(corner[0] - start[0], corner[1] - start[1]);
  const ux = (corner[0] - start[0]) / edge;
  const uy = (corner[1] - start[1]) / edge;

  const tip: Point = [start[0] + ux * edge * REACH, start[1] + uy * edge * REACH];
  // The shaft stops where the arrowhead begins, so the tip stays sharp.
  const base: Point = [tip[0] - ux * HEAD_LENGTH, tip[1] - uy * HEAD_LENGTH];
  const head: Point[] = [
    tip,
    [base[0] - uy * HEAD_HALF_WIDTH, base[1] + ux * HEAD_HALF_WIDTH],
    [base[0] + uy * HEAD_HALF_WIDTH, base[1] - ux * HEAD_HALF_WIDTH],
  ];

  return [
    `<polygon points="${REGION.map(pt).join(' ')}" fill="none" stroke="currentColor" stroke-width="${OUTLINE_STROKE}" stroke-linejoin="round"/>`,
    `<line x1="${round(start[0])}" y1="${round(start[1])}" x2="${round(base[0])}" y2="${round(base[1])}" stroke="currentColor" stroke-width="${ARROW_STROKE}" stroke-linecap="round"/>`,
    `<polygon points="${head.map(pt).join(' ')}" fill="currentColor"/>`,
    `<circle cx="${round(start[0])}" cy="${round(start[1])}" r="${ORIGIN_RADIUS}" fill="currentColor"/>`,
  ].join('');
}

interface MarkOptions {
  /** Width and height in pixels. */
  size?: number;
  /** A fixed color, for files such as the favicon that cannot inherit one. */
  color?: string;
  /** Accessible name. Omit when the mark sits beside the wordmark. */
  title?: string;
}

export function markSvg(options: MarkOptions = {}): string {
  const { size = 32, color, title } = options;
  const accessibility = title ? `role="img" aria-label="${title}"` : 'aria-hidden="true"';
  const colorAttribute = color ? ` color="${color}"` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="${size}" height="${size}"${colorAttribute} ${accessibility}>${markBody()}</svg>`;
}
