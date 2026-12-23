// The Pivot Rule mark: a feasible region with one directed pivot, from a vertex
// to an adjacent vertex. Each candidate is a list of vertices plus the edge the
// arrow follows, so the geometry can be adjusted by changing numbers.
//
// Drawn on a 32 by 32 grid. The masthead and the favicon are produced from the
// same description.

type Point = [number, number];

interface MarkDefinition {
  label: string;
  description: string;
  region: Point[];
  /** Index of the vertex the pivot leaves, and of the adjacent one it reaches. */
  from: number;
  to: number;
  style: 'outline' | 'constraints' | 'solid';
}

export const MARKS = {
  a: {
    label: 'A. Outlined region',
    description: 'A pentagon drawn in a thin line, with the pivot along one edge.',
    region: [
      [5, 26],
      [4, 13],
      [14, 4],
      [27, 10],
      [25, 26],
    ],
    from: 1,
    to: 2,
    style: 'outline',
  },
  b: {
    label: 'B. Constraint lines',
    description: 'The region as the space between four crossing constraint lines.',
    region: [
      [8, 24],
      [10, 9],
      [23, 7],
      [25, 22],
    ],
    from: 0,
    to: 1,
    style: 'constraints',
  },
  c: {
    label: 'C. Solid region',
    description: 'A tinted region with no outline, and a heavier pivot.',
    region: [
      [4, 24],
      [9, 7],
      [24, 5],
      [28, 19],
      [17, 28],
    ],
    from: 1,
    to: 2,
    style: 'solid',
  },
} satisfies Record<string, MarkDefinition>;

export type MarkVariant = keyof typeof MARKS;

const round = (n: number) => Math.round(n * 100) / 100;
const pt = ([x, y]: Point) => `${round(x)},${round(y)}`;

/** Extend the segment a-b by `by` units beyond both ends. */
function extend(a: Point, b: Point, by: number): [Point, Point] {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const ux = (b[0] - a[0]) / length;
  const uy = (b[1] - a[1]) / length;
  return [
    [a[0] - ux * by, a[1] - uy * by],
    [b[0] + ux * by, b[1] + uy * by],
  ];
}

/** The inner markup of a mark, without the enclosing <svg>. */
function markBody(variant: MarkVariant): string {
  const mark: MarkDefinition = MARKS[variant];
  const { region, style } = mark;
  const start = region[mark.from]!;
  const end = region[mark.to]!;

  const heavy = style === 'solid' ? 3.25 : 3;
  const headLength = 7.5;
  const headHalfWidth = 4;

  const length = Math.hypot(end[0] - start[0], end[1] - start[1]);
  const ux = (end[0] - start[0]) / length;
  const uy = (end[1] - start[1]) / length;
  // The shaft stops where the arrowhead begins, so the tip stays sharp.
  const base: Point = [end[0] - ux * headLength, end[1] - uy * headLength];
  const head: Point[] = [
    end,
    [base[0] - uy * headHalfWidth, base[1] + ux * headHalfWidth],
    [base[0] + uy * headHalfWidth, base[1] - ux * headHalfWidth],
  ];

  const parts: string[] = [];

  if (style === 'outline') {
    parts.push(
      `<polygon points="${region.map(pt).join(' ')}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>`,
    );
  } else if (style === 'solid') {
    parts.push(`<polygon points="${region.map(pt).join(' ')}" fill="currentColor" opacity="0.18"/>`);
  } else {
    region.forEach((vertex, i) => {
      const [a, b] = extend(vertex, region[(i + 1) % region.length]!, 4);
      parts.push(
        `<line x1="${round(a[0])}" y1="${round(a[1])}" x2="${round(b[0])}" y2="${round(b[1])}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>`,
      );
    });
  }

  parts.push(
    `<line x1="${round(start[0])}" y1="${round(start[1])}" x2="${round(base[0])}" y2="${round(base[1])}" stroke="currentColor" stroke-width="${heavy}" stroke-linecap="round"/>`,
    `<polygon points="${head.map(pt).join(' ')}" fill="currentColor"/>`,
    `<circle cx="${round(start[0])}" cy="${round(start[1])}" r="${style === 'solid' ? 2.6 : 2.3}" fill="currentColor"/>`,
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
