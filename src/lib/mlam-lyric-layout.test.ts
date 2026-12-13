import { describe, expect, it } from 'vitest';
import { fitLyric, touchesLyric } from './mlam-lyric-layout';

describe('lyric content margins', () => {
  it('removes whole letters touching either lyric edge, but not another line', () => {
    const lyric = { left: 100, right: 200, top: 30, bottom: 60 };
    expect(touchesLyric({ left: 90, right: 102, top: 30, bottom: 60 }, lyric)).toBe(true);
    expect(touchesLyric({ left: 198, right: 210, top: 30, bottom: 60 }, lyric)).toBe(true);
    expect(touchesLyric({ left: 80, right: 95, top: 30, bottom: 60 }, lyric)).toBe(false);
    expect(touchesLyric({ left: 110, right: 120, top: 70, bottom: 90 }, lyric)).toBe(false);
  });
  it('moves right-edge words back inside the text margin', () => {
    expect(fitLyric(320, 150, 24, 378)).toEqual({ left: 228, scale: 1 });
  });
  it('never moves a word past the left margin', () => {
    expect(fitLyric(-12, 150, 24, 378).left).toBe(24);
  });
  it('fits an oversized word within both margins', () => {
    const result = fitLyric(100, 708, 24, 378);
    expect(result).toEqual({ left: 24, scale: .5 });
    expect(result.left + 708 * result.scale).toBe(378);
  });
});