import { describe, expect, it } from 'vitest';
import { activeLyric, brandLyricWord, lyricSlot, MLAM_LYRICS, MLAM_HEADLINE } from './mlam-lyrics';
describe('synced lyrics', () => {
  it('highlights only sung brand words and clears during silence', () => {
    expect(brandLyricWord(0)).toBe('market');
    expect(brandLyricWord(3)).toBe('like');
    expect(brandLyricWord(4)).toBe('a');
    expect(brandLyricWord(5)).toBe('mystic');
    expect(brandLyricWord(20)).toBeNull();
    expect(brandLyricWord(-1)).toBeNull();
  });
  it('shows nothing before the vocals start', () => { expect(activeLyric(2)).toBe(-1); });
  it('shows the first sung word while it is sung', () => { expect(activeLyric(8.05)).toBe(0); });
  it('switches exactly at the measured first chorus boundaries', () => {
    expect(activeLyric(8.69)).toBe(2);
    expect(activeLyric(8.70)).toBe(3);
    expect(activeLyric(9.18)).toBe(5);
  });
  it('lands consecutive words in different headline slots', () => { expect(lyricSlot(0)).not.toBe(lyricSlot(1)); expect(lyricSlot(20)).toBeLessThan(MLAM_HEADLINE.length); });
  it('keeps cues in time order', () => { MLAM_LYRICS.forEach((c, i) => { const previous = MLAM_LYRICS[i - 1]; if (previous) expect(c[0]).toBeGreaterThanOrEqual(previous[0]); }); });
});
