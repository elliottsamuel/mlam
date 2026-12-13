import { expect, it } from 'vitest';
import { FIVES_DOOR, fivesDeal, fivesWins, fivesOperator, fivesOutcome, fivesProgress, fivesPull, fivesReturn, fivesShape, fivesWall } from './mlam-fives';

it('wins when the two numbers add up to a multiple of 5', () => {
  expect(fivesOutcome(2, 3)).toEqual({ value: 5, win: true, points: 50 });
  expect(fivesOutcome(6, 9)).toEqual({ value: 15, win: true, points: 150 });
  expect(fivesOutcome(3, 3).win).toBe(false);
});
it('launches opposite the pull and clamps the pull radius', () => {
  expect(fivesPull(0, 200, 100)).toMatchObject({ x: 0, y: 100, power: 1, vy: -16 });
  expect(fivesPull(0, 0, 100).power).toBe(0);
});
it('reflects off the side it crosses, including the doorway', () => {
  const shape = fivesShape(10, 100);
  const a = Math.PI / 10, hit = fivesWall({ x: Math.cos(a) * 92, y: Math.sin(a) * 92, vx: Math.cos(a) * 5, vy: Math.sin(a) * 5 }, shape, 10);
  expect(hit?.side).toBe(0);
  expect(hit?.vx).toBeCloseTo(-Math.cos(a) * 5);
  expect(fivesWall({ x: 0, y: 95, vx: 0, vy: 5 }, shape, 10)?.side).toBe(FIVES_DOOR);
  expect(fivesWall({ x: 0, y: 0, vx: 5, vy: 0 }, shape, 10)).toBeNull();
});
it('deals digits 1–9 on every side, including the doorway', () => {
  const d = fivesDeal(() => .999);
  expect(d[FIVES_DOOR]).toBe(9);
  expect(d).toHaveLength(10);
});
it('deals boards with several winning pairs for every operator', () => {
  let seed = 7; const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (const op of ['+', '×', '−', '÷'] as const) for (let i = 0; i < 20; i++) expect(fivesWins(fivesDeal(rand, op), op)).toBeGreaterThanOrEqual(op === '÷' ? 3 : 6);
});
it('fills the loading bar once loaded and never before', () => {
  expect(fivesProgress(.9, true)).toBe(1);
  expect(fivesProgress(.89, false)).toBeLessThan(.9);
});
it('changes the operator on each new turn and repeats after all four', () => {
  expect([0, 1, 2, 3, 4].map(fivesOperator)).toEqual(['+', '×', '−', '÷', '+']);
});
it('evaluates multiplication and awards points for its multiple of 5', () => {
  expect(fivesOutcome(5, 3, '×')).toEqual({ value: 15, win: true, points: 150 });
  expect(fivesOutcome(3, 3, '×').win).toBe(false);
});
it('evaluates subtraction, including negative multiples but not zero', () => {
  expect(fivesOutcome(9, 4, '−')).toEqual({ value: 5, win: true, points: 50 });
  expect(fivesOutcome(4, 9, '−')).toEqual({ value: -5, win: true, points: 50 });
  expect(fivesOutcome(5, 5, '−').win).toBe(false);
});
it('evaluates division without awarding rounded fractions or invalid results', () => {
  expect(fivesOutcome(5, 1, '÷')).toEqual({ value: 5, win: true, points: 50 });
  expect(fivesOutcome(9, 2, '÷')).toEqual({ value: 4.5, win: false, points: 0 });
  expect(fivesOutcome(5, 0, '÷').win).toBe(false);
});
it('returns past home briefly before settling exactly at its center', () => {
  expect(fivesReturn(0)).toBe(1);
  expect(fivesReturn(.4)).toBeLessThan(0);
  expect(fivesReturn(.9)).toBeGreaterThan(0);
  expect(fivesReturn(1)).toBe(0);
});
