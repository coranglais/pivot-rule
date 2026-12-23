// The Pivot Rule mark: a feasible region with one directed pivot along an edge.
//
// The arrow is the dominant element and the region supplies context. Each
// candidate is an irregular convex polygon with one long edge. The arrow starts
// at a vertex of that edge and runs part or all of the way along it.
//
// A candidate is a list of vertices and a few numbers, so the geometry can be
// adjusted without redrawing. Everything is on a 32 by 32 grid, and the masthead
// and the favicon are produced from the same description.

type Point = [number, number];

interface MarkDefinition {
  label: string;
  description: string;
  /** Vertices of the region, in order. */
  region: Point[];
  /** Index of the vertex the pivot leaves, and of the adjacent one it heads for. */
  from: number;
  to: number;
  /** How far along the edge the arrow reaches: 1 is the whole edge. */
  reach: number;
  /** Tint the inside of the region. */
  tint?: boolean;
  /** Mark the other vertices with small dots. */
  vertices?: boolean;
}

export const MARKS = {
  diagonal: {
    label: 'Diagonal',
    description:
      'A four-sided region with a long rising edge. The arrow climbs about three quarters of it.',
    region: [
      [4, 27],
      [26, 5],
      [29, 16],
      [21, 28],
    ],
    from: 0,
    to: 1,
    reach: 0.74,
  },
  base: {
    label: 'Base',
    description:
      'A five-sided region resting on its long edge, lightly tinted. The arrow runs along the base.',
    region: [
      [3, 25],
      [29, 21],
      [25, 9],
      [13, 4],
      [5, 12],
    ],
    from: 0,
    to: 1,
    reach: 0.68,
    tint: true,
  },
  steep: {
    label: 'Steep',
    description:
      'A tall four-sided region with small dots at its vertices. The arrow climbs the steep long edge.',
    region: [
      [8, 29],
      [15, 3],
      [27, 11],
      [25, 24],
    ],
    from: 0,
    to: 1,
    reach: 0.8,
    vertices: true,
  },
} satisfies Record<string, MarkDefinition>;

export type MarkVariant = keyof typeof MARKS;

const REGION_STROKE = 1;
const ARROW_STROKE = 3.25;
const HEAD_LENGTH = 8;
const HEAD_HALF_WIDTH = 4.25;
const ORIGIN_RADIUS = 2.4;
const VERTEX_RADIUS = 1.3;

const round = (n: number) => Math.round(n * 100) / 100;
const pt = ([x, y]: Point) => `${round(x)},${round(y)}`;

/** The inner markup of a mark, without the enclosing <svg>. */
function markBody(variant: MarkVariant): string {
  const mark: MarkDefinition = MARKS[variant];
  const { region } = mark;
  const start = region[mark.from]!;
  const corner = region[mark.to]!;

  const edge = Math.hypot(corner[0] - start[0], corner[1] - start[1]);
  const ux = (corner[0] - start[0]) / edge;
  const uy = (corner[1] - start[1]) / edge;

  const tip: Point = [start[0] + ux * edge * mark.reach, start[1] + uy * edge * mark.reach];
  // The shaft stops where the arrowhead begins, so the tip stays sharp.
  const base: Point = [tip[0] - ux * HEAD_LENGTH, tip[1] - uy * HEAD_LENGTH];
  const head: Point[] = [
    tip,
    [base[0] - uy * HEAD_HALF_WIDTH, base[1] + ux * HEAD_HALF_WIDTH],
    [base[0] + uy * HEAD_HALF_WIDTH, base[1] - ux * HEAD_HALF_WIDTH],
  ];

  const parts: string[] = [
    `<polygon points="${region.map(pt).join(' ')}" fill="${mark.tint ? 'currentColor' : 'none'}" fill-opacity="0.1" stroke="currentColor" stroke-width="${REGION_STROKE}" stroke-linejoin="round"/>`,
  ];

  if (mark.vertices) {
    region.forEach((vertex, i) => {
      if (i === mark.from) return;
      parts.push(
        `<circle cx="${round(vertex[0])}" cy="${round(vertex[1])}" r="${VERTEX_RADIUS}" fill="currentColor"/>`,
      );
    });
  }

  parts.push(
    `<line x1="${round(start[0])}" y1="${round(start[1])}" x2="${round(base[0])}" y2="${round(base[1])}" stroke="currentColor" stroke-width="${ARROW_STROKE}" stroke-linecap="round"/>`,
    `<polygon points="${head.map(pt).join(' ')}" fill="currentColor"/>`,
    `<circle cx="${round(start[0])}" cy="${round(start[1])}" r="${ORIGIN_RADIUS}" fill="currentColor"/>`,
  );

  return parts.join('');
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
