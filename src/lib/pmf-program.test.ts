import { describe, expect, it } from 'vitest';
import { PMF_PROGRAM, MEMBERSHIP_SUBSCRIBE_URL, PMF_SKILL_DETAILS, pmfModuleTotal } from './pmf-program';
describe('PMF membership program', () => {
  it('prices membership at $1,000 per month', () => { expect(PMF_PROGRAM.membershipMonthlyPrice).toBe(1000); });
  it('includes five live workshops per module', () => { expect(PMF_PROGRAM.workshopsPerModule).toBe(5); });
  it('offers pre-program support for enrollment before November 9', () => { expect(PMF_PROGRAM.earlyEnrollmentSupportBefore).toBe('2026-11-09'); });
  it('adds $500 for each selected module without duplicate charges', () => {
    expect(pmfModuleTotal([])).toBe(0);
    expect(pmfModuleTotal([1,3])).toBe(1000);
    expect(pmfModuleTotal([1,2,3,4,5])).toBe(2500);
    expect(pmfModuleTotal([2,2,99])).toBe(500);
  });
  it('teaches five sequential steps over five weeks', () => {
    expect(PMF_PROGRAM.weeks.map(w => w.step)).toEqual([1, 2, 3, 4, 5]);
  });
  it('proposes November 9 through December 12 with seven days between modules', () => {
    expect(PMF_PROGRAM.tentative).toBe(true);
    expect(PMF_PROGRAM.weeks.map(w => w.date)).toEqual(['2026-11-09', '2026-11-16', '2026-11-23', '2026-11-30', '2026-12-07']);
    expect(PMF_PROGRAM.weeks.map(w => w.endDate)).toEqual(['2026-11-14', '2026-11-21', '2026-11-28', '2026-12-05', '2026-12-12']);
    for (let i = 1; i < PMF_PROGRAM.weeks.length; i++) {
      const previous = PMF_PROGRAM.weeks[i - 1];
      const current = PMF_PROGRAM.weeks[i];
      if (!previous || !current) throw new Error('Missing week');
      expect(Date.parse(current.date) - Date.parse(previous.date)).toBe(7 * 24 * 60 * 60 * 1000);
    }
  });
  it('enrolls through the existing premium Substack destination', () => {
    expect(MEMBERSHIP_SUBSCRIBE_URL).toBe('https://midlifemystic.substack.com/subscribe');
  });
  it('prices each week as a $500 standalone program', () => {
    expect(PMF_PROGRAM.weeks.every(w => w.price === 500)).toBe(true);
  });
  it('starts the live call at 10:00 a.m.', () => {
    expect([PMF_PROGRAM.calls.hour, PMF_PROGRAM.calls.minute]).toEqual([10, 0]);
  });
  it('offers a call every day of each program week', () => {
    expect(PMF_PROGRAM.calls.frequency).toBe('daily');
  });
  it('repeats the same material within each week', () => {
    expect(PMF_PROGRAM.calls.sameMaterialWithinWeek).toBe(true);
  });
  it('has a different lesson for each of the five method steps', () => {
    expect(PMF_PROGRAM.weeks.map(w => w.title)).toEqual([
      'Creativity', 'Communication', 'Empathy', 'Prioritization', 'Confidence',
    ]);
    expect(new Set(PMF_PROGRAM.weeks.map(w => w.title)).size).toBe(5);
  });
  it('labels each week with colored business-skill pills and no ampersands', () => {
    expect(PMF_PROGRAM.weeks.map(w => w.skills)).toEqual([
      ['Branding', 'Marketing'],
      ['Creativity', 'Product development'],
      ['Customer research', 'UX design'],
      ['Planning', 'Prioritization'],
      ['Joy', 'Assertiveness'],
    ]);
    expect(PMF_PROGRAM.weeks.every(w => w.skills && !w.skills.some(s => s.includes('&')))).toBe(true);
  });
  it('allows people to attend multiple days', () => {
    expect(PMF_PROGRAM.calls.multipleDaysAllowed).toBe(true);
  });
  it('limits the Elite invitation to five places', () => {
    expect(PMF_PROGRAM.elite.places).toBe(5);
  });
  it('uses Pacific Time for the 10 AM option', () => {
    expect(PMF_PROGRAM.calls.timeZone).toBe('America/Los_Angeles');
  });
  it('supports other session times across time zones', () => {
    expect(PMF_PROGRAM.calls.flexibleTimes).toBe(true);
  });
});
