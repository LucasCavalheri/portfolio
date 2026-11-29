// Hand-drawn geometry for the illustrations, computed at build time.
// Every shape is a little irregular on purpose: radii wobble, circles overshoot
// their start, lines drift off the straight path. A seed keeps the result
// identical between builds, so nothing changes from one deploy to the next.

type Point = readonly [number, number];

/** Deterministic pseudo-random numbers in [0, 1), from an integer seed. */
export const random = (seed: number) => {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
};

// whole units: at these sizes a tenth is invisible, and it halves the path bytes
const round = (value: number) => Math.round(value);

/** Smooth path through the points (Catmull-Rom turned into cubic Béziers). */
const smoothPath = (points: readonly Point[], closed = false) => {
  if (points.length < 2) return "";
  const at = (index: number) =>
    closed ? points[(index + points.length) % points.length] : points[Math.max(0, Math.min(points.length - 1, index))];
  const segments = closed ? points.length : points.length - 1;
  let d = `M${round(points[0][0])} ${round(points[0][1])}`;
  for (let index = 0; index < segments; index++) {
    const [x0, y0] = at(index - 1);
    const [x1, y1] = at(index);
    const [x2, y2] = at(index + 1);
    const [x3, y3] = at(index + 2);
    const c1x = x1 + (x2 - x0) / 6;
    const c1y = y1 + (y2 - y0) / 6;
    const c2x = x2 - (x3 - x1) / 6;
    const c2y = y2 - (y3 - y1) / 6;
    d += ` C${round(c1x)} ${round(c1y)} ${round(c2x)} ${round(c2y)} ${round(x2)} ${round(y2)}`;
  }
  return closed ? `${d} Z` : d;
};

type BlobOptions = { seed: number; wobble?: number; points?: number; squash?: number; rotate?: number };

/** A closed organic shape around a centre: the base of fills and bodies. */
export const blob = (cx: number, cy: number, radius: number, options: BlobOptions) => {
  const { seed, wobble = 0.12, points = 9, squash = 1, rotate = 0 } = options;
  const next = random(seed);
  const outline: Point[] = [];
  for (let index = 0; index < points; index++) {
    const angle = rotate + (index / points) * Math.PI * 2;
    const r = radius * (1 - wobble / 2 + next() * wobble);
    outline.push([cx + Math.cos(angle) * r, cy + Math.sin(angle) * r * squash]);
  }
  return smoothPath(outline, true);
};

type CircleOptions = { seed: number; wobble?: number; overshoot?: number; squash?: number; start?: number };

/** A circle drawn in one stroke: it does not close exactly, it overshoots. */
export const sketchCircle = (cx: number, cy: number, radius: number, options: CircleOptions) => {
  const { seed, wobble = 0.05, overshoot = 0.18, squash = 1, start = -2.2 } = options;
  const next = random(seed);
  const steps = 14;
  const total = Math.PI * 2 * (1 + overshoot);
  const outline: Point[] = [];
  for (let index = 0; index <= steps; index++) {
    const angle = start + (index / steps) * total;
    // the stroke drifts outwards as it goes round, like a hand that keeps moving
    const drift = 1 + (index / steps) * wobble;
    const r = radius * drift * (1 - wobble / 2 + next() * wobble);
    outline.push([cx + Math.cos(angle) * r, cy + Math.sin(angle) * r * squash]);
  }
  return smoothPath(outline);
};

type LineOptions = { seed: number; jitter?: number; steps?: number };

/** A line through the given points, with a slightly unsteady hand. */
export const sketchLine = (points: readonly Point[], options: LineOptions) => {
  const { seed, jitter = 1.6, steps = 2 } = options;
  const next = random(seed);
  const dense: Point[] = [];
  for (let index = 0; index < points.length - 1; index++) {
    const [ax, ay] = points[index];
    const [bx, by] = points[index + 1];
    for (let step = 0; step < steps; step++) {
      const t = step / steps;
      const offset = index === 0 && step === 0 ? 0 : (next() - 0.5) * 2 * jitter;
      dense.push([ax + (bx - ax) * t + offset, ay + (by - ay) * t + offset]);
    }
  }
  dense.push(points[points.length - 1]);
  return smoothPath(dense);
};

/** A closed shape through the given corners, softened and a little uneven. */
export const sketchPolygon = (points: readonly Point[], options: LineOptions) => {
  const { seed, jitter = 1.4, steps = 2 } = options;
  const next = random(seed);
  const dense: Point[] = [];
  for (let index = 0; index < points.length; index++) {
    const [ax, ay] = points[index];
    const [bx, by] = points[(index + 1) % points.length];
    for (let step = 0; step < steps; step++) {
      const t = step / steps;
      dense.push([ax + (bx - ax) * t + (next() - 0.5) * 2 * jitter, ay + (by - ay) * t + (next() - 0.5) * 2 * jitter]);
    }
  }
  return smoothPath(dense, true);
};

/** A small four-pointed sparkle, as two curved strokes. */
export const sparkle = (cx: number, cy: number, size: number) => {
  const s = size;
  const k = size * 0.18;
  return [
    `M${cx} ${cy - s} Q${cx + k} ${cy - k} ${cx} ${cy + s}`,
    `M${cx - s} ${cy} Q${cx - k} ${cy + k} ${cx + s} ${cy}`,
  ].join(" ");
};

/** A filled four-pointed star with concave sides. */
export const star = (cx: number, cy: number, size: number, pinch = 0.16) => {
  const s = size;
  const k = size * pinch;
  return (
    `M${cx} ${cy - s} Q${cx + k} ${cy - k} ${cx + s} ${cy} Q${cx + k} ${cy + k} ${cx} ${cy + s} ` +
    `Q${cx - k} ${cy + k} ${cx - s} ${cy} Q${cx - k} ${cy - k} ${cx} ${cy - s} Z`
  );
};

type RectOptions = { seed: number; radius?: number; jitter?: number };

/** A rounded rectangle drawn by hand: straight-ish sides, soft uneven corners. */
export const sketchRect = (x: number, y: number, width: number, height: number, options: RectOptions) => {
  const { seed, radius = 6, jitter = 1 } = options;
  const next = random(seed);
  const j = () => (next() - 0.5) * 2 * jitter;
  const r = Math.min(radius, width / 2, height / 2);
  const corners = {
    topLeft: [x + j(), y + j()],
    topRight: [x + width + j(), y + j()],
    bottomRight: [x + width + j(), y + height + j()],
    bottomLeft: [x + j(), y + height + j()],
  };
  const [tlx, tly] = corners.topLeft;
  const [trx, topRightY] = corners.topRight;
  const [brx, bry] = corners.bottomRight;
  const [blx, bly] = corners.bottomLeft;
  // each side bows very slightly, as a hand-drawn line does
  const bow = () => j() * 0.8;
  return [
    `M${round(tlx + r)} ${round(tly)}`,
    `Q${round((tlx + trx) / 2)} ${round((tly + topRightY) / 2 + bow())} ${round(trx - r)} ${round(topRightY)}`,
    `Q${round(trx)} ${round(topRightY)} ${round(trx)} ${round(topRightY + r)}`,
    `Q${round((trx + brx) / 2 + bow())} ${round((topRightY + bry) / 2)} ${round(brx)} ${round(bry - r)}`,
    `Q${round(brx)} ${round(bry)} ${round(brx - r)} ${round(bry)}`,
    `Q${round((brx + blx) / 2)} ${round((bry + bly) / 2 + bow())} ${round(blx + r)} ${round(bly)}`,
    `Q${round(blx)} ${round(bly)} ${round(blx)} ${round(bly - r)}`,
    `Q${round((blx + tlx) / 2 + bow())} ${round((bly + tly) / 2)} ${round(tlx)} ${round(tly + r)}`,
    `Q${round(tlx)} ${round(tly)} ${round(tlx + r)} ${round(tly)}`,
    "Z",
  ].join(" ");
};
