// The Pivot Rule mark: a feasible region with one directed pivot along an edge.
//
// The region is an irregular four-sided polygon with one long rising edge. The
// arrow starts at the lower vertex of that edge and runs part of the way along
// it, so it reads as motion along the edge. The arrow is the dominant element,
// and the region, drawn in a lighter line, supplies context.
//
// A candidate is the shared geometry plus a few weights, so the mark can be
// tuned by changing numbers. Everything is on a 32 by 32 grid, and the masthead
// and the favicon are produced from the same description.

type Point = [number, number];

/** Vertices of the region, in order. The arrow follows the first edge. */
const REGION: Point[] = [
  [4, 27],
  [26, 5],
  [29, 16],
  [21, 28],
];

interface MarkDefinition {
  label: string;
  description: string;
  /** How far along the edge the arrow reaches: 1 is the whole edge. */
  reach: number;
  /** Stroke widths of the arrow shaft and of the region outline. */
  arrow: number;
  outline: number;
  /** Arrowhead length and half-width, and the radius of the dot at the origin. */
  headLength: number;
  headHalfWidth: number;
  origin: number;
}

export const MARKS = {
  refined: {
    label: 'Refined',
    description: 'Lighter shaft and head, a smaller origin dot, and a slightly shorter arrow.',
    reach: 0.64,
    arrow: 2.25,
    outline: 1,
    headLength: 6.5,
    headHalfWidth: 3.3,
    origin: 1.7,
  },
  lighter: {
    label: 'Lighter still',
    description: 'One step further in the same direction, for comparison at small sizes.',
    reach: 0.6,
    arrow: 1.8,
    outline: 0.9,
    headLength: 5.75,
    headHalfWidth: 2.9,
    origin: 1.4,
  },
  previous: {
    label: 'Previous round',
    description: 'The Diagonal candidate as first reviewed, kept only for comparison.',
    reach: 0.74,
    arrow: 3.25,
    outline: 1,
    headLength: 8,
    headHalfWidth: 4.25,
    origin: 2.4,
  },
} satisfies Record<string, MarkDefinition>;

export type MarkVariant = keyof typeof MARKS;

const round = (n: number) => Math.round(n * 100) / 100;
const pt = ([x, y]: Point) => `${round(x)},${round(y)}`;

/** The inner markup of a mark, without the enclosing <svg>. */
function markBody(variant: MarkVariant): string {
  const mark: MarkDefinition = MARKS[variant];
  const start = REGION[0]!;
  const corner = REGION[1]!;

  const edge = Math.hypot(corner[0] - start[0], corner[1] - start[1]);
  const ux = (corner[0] - start[0]) / edge;
  const uy = (corner[1] - start[1]) / edge;

  const tip: Point = [start[0] + ux * edge * mark.reach, start[1] + uy * edge * mark.reach];
  // The shaft stops where the arrowhead begins, so the tip stays sharp.
  const base: Point = [tip[0] - ux * mark.headLength, tip[1] - uy * mark.headLength];
  const head: Point[] = [
    tip,
    [base[0] - uy * mark.headHalfWidth, base[1] + ux * mark.headHalfWidth],
    [base[0] + uy * mark.headHalfWidth, base[1] - ux * mark.headHalfWidth],
  ];

  return [
    `<polygon points="${REGION.map(pt).join(' ')}" fill="none" stroke="currentColor" stroke-width="${mark.outline}" stroke-linejoin="round"/>`,
    `<line x1="${round(start[0])}" y1="${round(start[1])}" x2="${round(base[0])}" y2="${round(base[1])}" stroke="currentColor" stroke-width="${mark.arrow}" stroke-linecap="round"/>`,
    `<polygon points="${head.map(pt).join(' ')}" fill="currentColor"/>`,
    `<circle cx="${round(start[0])}" cy="${round(start[1])}" r="${mark.origin}" fill="currentColor"/>`,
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

export function markSvg(variant: MarkVariant, options: MarkOptions = {}): string {
  const { size = 32, color, title } = options;
  const accessibility = title ? `role="img" aria-label="${title}"` : 'aria-hidden="true"';
  const colorAttribute = color ? ` color="${color}"` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="${size}" height="${size}"${colorAttribute} ${accessibility}>${markBody(variant)}</svg>`;
}
