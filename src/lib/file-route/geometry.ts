/**
 * Pure geometry for the file line: the route drawn down each page that
 * passes through every section marker.
 */

export type Point = readonly [x: number, y: number];

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export const EMPTY_BOX: Box = { x: 0, y: 0, w: 0, h: 0 };

const CORNER_RADIUS = 14;
const fmt = (value: number) => value.toFixed(1);

/**
 * Builds an SVG path through the points, with straight segments joined by
 * small rounded corners.
 */
export function roundedPath(points: readonly Point[], radius = CORNER_RADIUS): string {
  if (points.length === 0) return "";
  let d = `M${Math.round(points[0][0])} ${Math.round(points[0][1])}`;

  for (let i = 1; i < points.length - 1; i++) {
    const [ax, ay] = points[i - 1];
    const [cx, cy] = points[i];
    const [ex, ey] = points[i + 1];
    const l1 = Math.hypot(cx - ax, cy - ay);
    const l2 = Math.hypot(ex - cx, ey - cy);
    if (l1 < 1 || l2 < 1) continue;
    const q = Math.min(radius, l1 / 2, l2 / 2);
    d +=
      ` L${fmt(cx + ((ax - cx) * q) / l1)} ${fmt(cy + ((ay - cy) * q) / l1)}` +
      ` Q${fmt(cx)} ${fmt(cy)} ${fmt(cx + ((ex - cx) * q) / l2)} ${fmt(cy + ((ey - cy) * q) / l2)}`;
  }

  const last = points[points.length - 1];
  return `${d} L${fmt(last[0])} ${fmt(last[1])}`;
}

/**
 * Offsets below are in design pixels. `unit` converts them to CSS pixels at
 * the current root font size (1 when the root is 16px), so the line keeps
 * its place relative to the content as the interface scales.
 */
interface RouteScale {
  wide: boolean;
  unit: number;
}

export interface HomeRouteInput extends RouteScale {
  hero: Box;
  visual: Box;
  startCard: Box;
  firstStation: Point;
  endStation: Point;
  nodes: readonly Point[];
  endSection: Box;
  mark: Box;
  end: Point;
}

/**
 * Home: the line leaves the example file in the hero, runs down the start
 * side, weaves through the three numbered steps and ends in the logo pin.
 */
export function homeRoute(input: HomeRouteInput): Point[] {
  const { wide, unit, hero, visual, startCard, firstStation, endStation, nodes, endSection, mark, end } = input;
  const gx = firstStation[0];
  const sx = startCard.x + startCard.w / 2;
  const y0 = hero.y + hero.h - (wide ? 44 : 32) * unit;
  const points: Point[] = [
    [sx, visual.y + visual.h - 40 * unit],
    [sx, y0],
    [gx, y0],
  ];

  if (wide && nodes.length >= 3) {
    const offset = (22 + 28) * unit;
    const [n0, n1, n2] = nodes;
    points.push(
      [gx, n0[1]],
      [n1[0] - offset, n0[1]],
      [n1[0] - offset, n1[1]],
      [n2[0] - offset, n1[1]],
      [n2[0] - offset, n2[1]],
      [endStation[0], n2[1]],
      [endStation[0], end[1]],
      [end[0], end[1]],
    );
  } else {
    const y1 = endSection.y + 40 * unit;
    const rx = mark.x + mark.w + 36 * unit;
    points.push([gx, y1], [rx, y1], [rx, end[1]], [end[0], end[1]]);
  }
  return points;
}

export interface PageRouteInput extends RouteScale {
  firstStation: Point;
  endSection: Box;
  endInner: Box;
  mark: Box;
  end: Point;
}

/** Inner pages: down the start side, across the closing section, into the pin. */
export function pageRoute({ wide, unit, firstStation, endSection, endInner, mark, end }: PageRouteInput): Point[] {
  const gx = firstStation[0];
  const y1 = endSection.y + (wide ? 56 : 36) * unit;
  const rx = wide ? endInner.x + endInner.w + 49 * unit : mark.x + mark.w + 36 * unit;
  return [
    [gx, firstStation[1]],
    [gx, y1],
    [rx, y1],
    [rx, end[1]],
    [end[0], end[1]],
  ];
}

export interface PathSample {
  length: number;
  x: number;
  y: number;
}

/** Samples a path every `step` pixels, for fast lookups while scrolling. */
export function samplePath(path: SVGPathElement, step = 6): PathSample[] {
  const total = path.getTotalLength();
  const samples: PathSample[] = [];
  for (let length = 0; length <= total; length += step) {
    const point = path.getPointAtLength(length);
    samples.push({ length, x: point.x, y: point.y });
  }
  return samples;
}

/** Path length at the sample nearest to a point. */
export function nearestLength(samples: readonly PathSample[], [x, y]: Point): number {
  let best = Infinity;
  let at = 0;
  for (const sample of samples) {
    const distance = Math.hypot(sample.x - x, sample.y - y);
    if (distance < best) {
      best = distance;
      at = sample.length;
    }
  }
  return at;
}

/** Path length reached when the reading line is at `y`. */
export function lengthAtY(samples: readonly PathSample[], y: number): number {
  let reached = 0;
  for (const sample of samples) {
    if (sample.y <= y) reached = sample.length;
    else break;
  }
  return reached;
}
