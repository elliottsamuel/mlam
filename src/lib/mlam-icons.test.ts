import { describe, expect, it } from 'vitest';
import { mlamIconsJourney } from './mlam-icons';
describe('portrait slideshow', () => {
  it('suspends music only between portrait entry and the logo handoff', () => {
    expect(mlamIconsJourney(3249, 1000).slideshowActive).toBe(false);
    expect(mlamIconsJourney(3250, 1000).slideshowActive).toBe(true);
    expect(mlamIconsJourney(10749, 1000).slideshowActive).toBe(true);
    expect(mlamIconsJourney(10750, 1000).slideshowActive).toBe(false);
  });
  it('presents five portraits, then the closing question', () => {
    expect(mlamIconsJourney(0, 1000).frames).toHaveLength(6);
    for (let i = 0; i < 6; i++) {
      const state = mlamIconsJourney((3.25 + i * 1.25 + .6) * 1000, 1000);
      expect(state.frames[i]?.opacity).toBe(1);
      expect(state.frames.filter(f => f.opacity > 0)).toHaveLength(1);
    }
  });
  it('crossfades the last portrait directly into the logo without revealing the heart', () => {
    const halfway = mlamIconsJourney(10900, 1000);
    expect(halfway.heartHidden).toBe(1);
    expect(halfway.logo).toBeCloseTo(.5);
    expect(halfway.frames[5]?.opacity).toBeCloseTo(.5);
    expect(mlamIconsJourney(11050, 1000).logo).toBe(1);
    expect(mlamIconsJourney(11500, 1000).openingScroll).toBe(4000);
  });
  it('restores the heart only on returning before the slideshow and reverses deterministically', () => {
    expect(mlamIconsJourney(3000, 1000).heartHidden).toBe(0);
    const samples = [0, 3250, 4000, 6000, 9000, 10500, 11000, 12000, 13000];
    expect(samples.map(s => mlamIconsJourney(s, 1000))).toEqual([...samples].reverse().map(s => mlamIconsJourney(s, 1000)).reverse());
  });
});