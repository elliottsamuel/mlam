/** Pure rules and geometry for the "Fives" preloader game. */
export const FIVES_SIDES = 10;
/** Sides are rotated so side 2 faces straight down: the doorway to the Entrée button. */
export const FIVES_OFFSET = Math.PI / 10;
export const FIVES_DOOR = 2;
/** Energy kept on each wall bounce, and per-frame rolling friction. */
export const FIVES_BOUNCE = .93;
export const FIVES_FRICTION = .994;
/** Stronger friction after a round is scored so the puck settles where it is. */
export const FIVES_SETTLE = .965;
export const FIVES_START = [3, 7, 5, 4, 1, 6, 8, 2, 9, 5];
type Pt = { x: number; y: number };

export const FIVES_OPERATORS = ['+', '×', '−', '÷'] as const;
export type FivesOperator = typeof FIVES_OPERATORS[number];
export function fivesOperator(turn: number): FivesOperator {
  return FIVES_OPERATORS[turn % FIVES_OPERATORS.length] ?? '+';
}

/** Nonzero integer multiples of 5 win; magnitude determines points. */
export function fivesOutcome(a: number, b: number, operator: FivesOperator = '+') {
  const value = operator === '×' ? a * b : operator === '−' ? a - b : operator === '÷' ? a / b : a + b;
  const win = Number.isInteger(value) && value !== 0 && value % 5 === 0;
  return { value, win, points: win ? Math.abs(value) * 10 : 0 };
}

/** A small overshoot followed by a soft return to the exact center. */
export function fivesReturn(t: number) {
  const p = Math.max(0, Math.min(1, t));
  if (p === 0) return 1;
  if (p === 1) return 0;
  return Math.exp(-p * 5) * Math.cos(p * Math.PI * 2) * (1 - p);
}

/** Radial pull from the puck's center; launch goes the opposite way, scaled by distance. */
export function fivesPull(dx: number, dy: number, limit: number) {
  const d = Math.hypot(dx, dy);
  const k = d > limit ? limit / d : 1;
  const x = dx * k, y = dy * k;
  const power = limit > 0 ? Math.min(1, d / limit) : 0;
  const len = Math.hypot(x, y) || 1, speed = power > 0 ? 4 + power * 12 : 0;
  return { x, y, power, vx: -x / len * speed, vy: -y / len * speed };
}

/** Regular polygon centered at 0,0; side k is centered on angle offset + k·2π/sides. */
export function fivesShape(sides: number, radius: number, offset = FIVES_OFFSET): Pt[] {
  return Array.from({ length: sides }, (_, i) => {
    const a = offset + (i - .5) * 2 * Math.PI / sides;
    return { x: Math.cos(a) * radius, y: Math.sin(a) * radius };
  });
}

/** Bounce a ball off whichever side of the convex polygon it has crossed (side k runs from vertex k to k+1). */
export function fivesWall(b: Pt & { vx: number; vy: number }, shape: Pt[], radius: number) {
  let best = -1, depth = 0, bnx = 0, bny = 0;
  shape.forEach((p, k) => {
    const q = shape[(k + 1) % shape.length] ?? p;
    const ex = q.x - p.x, ey = q.y - p.y, len = Math.hypot(ex, ey) || 1;
    const nx = ey / len, ny = -ex / len;
    const out = p.x * nx + p.y * ny > 0 ? 1 : -1;
    const d = ((b.x - p.x) * nx + (b.y - p.y) * ny) * out + radius;
    if (d > depth && (b.vx * nx + b.vy * ny) * out > 0) { best = k; depth = d; bnx = nx * out; bny = ny * out; }
  });
  if (best < 0) return null;
  const dot = b.vx * bnx + b.vy * bny;
  return { x: b.x - bnx * depth, y: b.y - bny * depth, vx: b.vx - 2 * dot * bnx, vy: b.vy - 2 * dot * bny, side: best };
}

/** Winning unordered pairs among the sides (either order counts for − and ÷). */
export function fivesWins(nums: number[], operator: FivesOperator) {
  let n = 0;
  for (let i = 0; i < nums.length; i++) for (let j = i + 1; j < nums.length; j++) {
    const a = nums[i] ?? 0, b = nums[j] ?? 0;
    if (fivesOutcome(a, b, operator).win || fivesOutcome(b, a, operator).win) n++;
  }
  return n;
}

/** New digits 1–9 on every side, re-dealt until the operator offers several winning pairs. */
export function fivesDeal(rand: () => number, operator: FivesOperator = '+', min = operator === '÷' ? 3 : 6) {
  // Division only wins with 5 ÷ 1 among single digits, so its pool favours those.
  const pool = operator === '÷' ? [1, 1, 5, 5, 2, 3, 4, 6, 7, 8, 9] : [1, 2, 3, 4, 5, 6, 7, 8, 9];
  let best: number[] = [];
  for (let t = 0; t < 60; t++) {
    const d = Array.from({ length: FIVES_SIDES }, () => pool[Math.floor(rand() * pool.length)] ?? 5);
    if (!best.length) best = d;
    if (fivesWins(d, operator) >= min) return d;
    if (fivesWins(d, operator) > fivesWins(best, operator)) best = d;
  }
  return best;
}

/** Loading creeps toward 90% and only reaches 100% once the page has loaded. */
export function fivesProgress(p: number, loaded: boolean) {
  return loaded ? 1 : p + (.9 - p) * .07;
}
