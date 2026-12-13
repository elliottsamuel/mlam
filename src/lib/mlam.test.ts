import { describe, expect, it } from 'vitest';
import { mlamSignupSchema, MLAM_WEEKS, MLAM_START_DATE, MLAM_HYPNOSIS, MLAM_HYPNOSIS_ACCESS, mlamOpening, mlamWeekJourney, mlamFinalWeekJourney, mlamLogoFade, mlamWeekLayers, mlamFourthShade, mlamCardJourney, mlamWeeksTimeline, mlamAudienceJourney, mlamHighlights } from './mlam';
describe('Market like a Mystic', () => {
  it('keeps fourth and fifth arrivals continuous through forward and reverse sampling', () => {
    const positions = [3099, 3100, 3101, 4099, 4100, 4101, 5099, 5100, 5101, 6099, 6100, 6101];
    const sample = (scroll: number) => ({ ...mlamWeekJourney(scroll, 1000, 600), ...mlamFinalWeekJourney(scroll, 1000, 600) });
    expect(positions.map(sample)).toEqual([...positions].reverse().map(sample).reverse());
    expect(sample(4099).exit).toBeCloseTo(.999);
    expect(sample(4100).exit).toBe(1);
    expect(sample(5100).fifth).toBe(0);
    expect(sample(5101).fifth).toBeCloseTo(.001);
    expect(sample(6100).fifth).toBe(1);
  });
  it('starts fourth-frame darkening only when five is one third into the frame', () => {
    expect(mlamFourthShade(0)).toBe(0);
    expect(mlamFourthShade(1 / 3)).toBe(0);
    expect(mlamFourthShade(2 / 3)).toBeCloseTo(.5);
    expect(mlamFourthShade(1)).toBe(1);
  });
  it('starts the logo fade only after the card is nearly halfway in', () => {
    expect(mlamLogoFade(1000, 1000)).toBe(0);
    expect(mlamLogoFade(550, 1000)).toBe(0);
    expect(mlamLogoFade(275, 1000)).toBe(.5);
    expect(mlamLogoFade(0, 1000)).toBe(1);
  });
  it('removes Week 3 at full Week 4 arrival and restores it in reverse', () => {
    expect(mlamWeekLayers(1).thirdVisible).toBe(false);
    expect(mlamWeekLayers(.99).thirdVisible).toBe(true);
    expect(mlamWeekLayers(0).thirdVisible).toBe(true);
  });
  it('shows Week 2 fully before overlaying Week 3', () => {
    expect(mlamWeekJourney(1000, 1000, 600)).toEqual({ entry: 0, read: 0, exit: 0 });
    expect(mlamWeekJourney(2000, 1000, 600)).toEqual({ entry: 1, read: 0, exit: 0 });
  });
  it('briefly holds Week 3 at arrival and after reading, without an extra full swipe', () => {
    expect(mlamWeekJourney(2250, 1000, 600).read).toBe(0);
    expect(mlamWeekJourney(2850, 1000, 600).read).toBe(600);
    expect(mlamWeekJourney(3100, 1000, 600).exit).toBe(0);
    expect(mlamWeekJourney(3600, 1000, 600).exit).toBe(.5);
  });
  it('holds Week 4 for one swipe before Week 5 enters', () => {
    expect(mlamFinalWeekJourney(5100, 1000, 600)).toEqual({ fifth: 0, fourthDrift: 1, fifthDrift: 0 });
    expect(mlamFinalWeekJourney(5600, 1000, 600).fifth).toBe(.5);
  });
  it('holds and gently drifts Week 5 over one swipe', () => {
    expect(mlamFinalWeekJourney(6100, 1000, 600)).toEqual({ fifth: 1, fourthDrift: 1, fifthDrift: 0 });
    expect(mlamFinalWeekJourney(7100, 1000, 600).fifthDrift).toBe(1);
  });
  it('starts the program on January 11, 2027', () => { expect(MLAM_START_DATE).toBe('2027-01-11'); });
  it('offers exactly two hypnotherapy sessions in Weeks 2 and 3', () => {
    expect(MLAM_HYPNOSIS.map(session => [session.week, session.name])).toEqual([[2, 'Lake'], [3, 'River']]);
    expect(MLAM_WEEKS.filter(week => week.immersive).map(week => week.number)).toEqual([2, 3]);
  });
  it('keeps the card on screen, moving slowly upward, until the page carries it out', () => {
    expect(mlamCardJourney(1000, 1000).offset).toBeCloseTo(.048);
    expect(mlamCardJourney(4000, 1000).offset).toBeCloseTo(-1.16);
    expect(mlamCardJourney(3250, 1000).offset).toBeCloseTo(-.06);
    expect(mlamCardJourney(1000, 1000).scale).toBeCloseTo(1.2);
    expect(mlamCardJourney(0, 1000).scale).toBe(1);
    expect(mlamCardJourney(4000, 1000).scale).toBe(1);
    expect(mlamCardJourney(1000, 1000).dark).toBe(1);
    expect(mlamCardJourney(4000, 1000).dark).toBe(0);
    expect(mlamCardJourney(1500, 1000).offset).toBeLessThan(mlamCardJourney(1000, 1000).offset);
  });
  it('gives every week its full overflow reading travel before advancing', () => {
    const overflow = [600, 800, 900, 500, 700];
    expect(mlamWeeksTimeline(850, 1000, overflow)[0]?.read).toBe(600);
    expect(mlamWeeksTimeline(1850, 1000, overflow)[1]?.entry).toBe(0);
    expect(mlamWeeksTimeline(2850, 1000, overflow)[1]?.entry).toBe(1);
    expect(mlamWeeksTimeline(3900, 1000, overflow)[1]?.read).toBe(800);
    const samples = [0, 100, 1850, 2850, 3900, 8000];
    expect(samples.map(s => mlamWeeksTimeline(s, 1000, overflow))).toEqual([...samples].reverse().map(s => mlamWeeksTimeline(s, 1000, overflow)).reverse());
  });
  it('includes two live sessions and both recordings for listening after the program', () => {
    expect(MLAM_HYPNOSIS_ACCESS).toEqual({ liveSessions: 2, recordings: 2, availableAfterProgram: true });
  });
  it('uses the revised Week 1 points with no summary continuations', () => {
    expect(MLAM_WEEKS.map(week => week.follows)).toEqual([0, 0, 0, 0, 0]);
    expect(MLAM_WEEKS[0]?.bullets).toHaveLength(3);
    expect(MLAM_WEEKS[4]?.headline).toBe('Make your work an expression of your life.');
    expect(MLAM_WEEKS[4]?.summary).toBe('Discover how showing up naturally as who you are can fuel everything you do and expand your reach.');
    expect(MLAM_WEEKS[4]?.bullets).toHaveLength(3);
    expect(MLAM_WEEKS[4]?.bullets[2]).toBe('Turn your audience into a community where **people feel they belong**');
    expect(MLAM_WEEKS[1]?.bullets[0]).toBe('Discover creative approaches to **generate revenue with your skills**');
    expect(mlamHighlights('a **b** c')).toEqual([{ text: 'a ', mark: false }, { text: 'b', mark: true }, { text: ' c', mark: false }]);
  });
  it('accepts panel opt-ins on the existing announcement pipeline', () => {
    expect(mlamSignupSchema.parse({ email: 'panel@example.com', formId: 'mlam-after-testimonials', source: 'mlam-panel' }).source).toBe('mlam-panel');
  });
  it('accepts only the two private signup form identifiers', () => { expect(mlamSignupSchema.safeParse({ email: 'student@example.com', formId: 'mlam-enroll' }).success).toBe(true); expect(mlamSignupSchema.safeParse({ email: 'student@example.com', formId: 'other' }).success).toBe(false); });
  it('holds the heart for multiple swipes and reverses deterministically', () => { expect(mlamOpening(2200, 1000)).toEqual({ documentExit: 1, documentScroll: 1, heart: 1, heartCopy: 1, heartExit: 0, glam: 0 }); expect(mlamOpening(0, 1000).documentExit).toBe(0); });
  it('scrolls the document before releasing the interface and revealing the heart copy', () => { const early = mlamOpening(250, 1000); expect(early.documentScroll).toBe(.3125); expect(early.documentExit).toBe(0); expect(early.heartCopy).toBe(0); expect(mlamOpening(1700, 1000).heartCopy).toBe(1); });
  it('keeps resting week frames gently drifting until the next frame arrives', () => {
    const o = [0, 0, 0, 0, 0];
    expect(mlamWeeksTimeline(0, 1000, o)[0]?.drift).toBe(0);
    expect(mlamWeeksTimeline(600, 1000, o)[0]?.drift).toBeCloseTo(24);
    expect(mlamWeeksTimeline(1200, 1000, o)[0]?.drift).toBeGreaterThan(mlamWeeksTimeline(1000, 1000, o)[0]?.drift ?? 0);
  });
  it('reveals the audience groups one at a time, then the promise, reversibly', () => {
    expect(mlamAudienceJourney(1000, 1000).items).toEqual([0, 0, 0]);
    expect(mlamAudienceJourney(1300, 1000).items[0]).toBe(1);
    expect(mlamAudienceJourney(1300, 1000).items[1]).toBe(0);
    expect(mlamAudienceJourney(2000, 1000).items).toEqual([1, 1, 1]);
    expect(mlamAudienceJourney(2900, 1000).promise).toBe(0);
    expect(mlamAudienceJourney(3400, 1000).promise).toBe(1);
    const s = [0, 900, 1500, 2400, 3200, 4300];
    expect(s.map(v => mlamAudienceJourney(v, 1000))).toEqual([...s].reverse().map(v => mlamAudienceJourney(v, 1000)).reverse());
  });
});
