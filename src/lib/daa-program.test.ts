import { describe, expect, it } from 'vitest';
import { DAA_PROGRAM, daaOpeningProgress } from './daa-program';

describe('DAA program commitments', () => {
  it('limits the program to 50 attendees', () => { expect(DAA_PROGRAM.groupPlaces).toBe(50); });
  it('starts January 11, 2027', () => { expect(DAA_PROGRAM.startDate).toBe('2027-01-11'); });
  it('limits Elite to five members', () => { expect(DAA_PROGRAM.elitePlaces).toBe(5); });
  it('runs for five weeks', () => { expect(DAA_PROGRAM.weeks).toBe(5); expect(DAA_PROGRAM.weeksOfLearning).toHaveLength(5); });
  it('offers workshops five days each week', () => { expect(DAA_PROGRAM.workshopDaysPerWeek).toBe(5); });
  it('schedules five consecutive weeks from the January 11 start', () => {
    expect(DAA_PROGRAM.weeksOfLearning.map(week => [week.startDate, week.endDate])).toEqual([
      ['2027-01-11', '2027-01-17'], ['2027-01-18', '2027-01-24'],
      ['2027-01-25', '2027-01-31'], ['2027-02-01', '2027-02-07'],
      ['2027-02-08', '2027-02-14'],
    ]);
  });
  it('keeps the letter reveal deterministic in both scroll directions', () => {
    expect(daaOpeningProgress(0, 800)).toBe(0);
    expect(daaOpeningProgress(400, 800)).toBe(.5);
    expect(daaOpeningProgress(800, 800)).toBe(1);
    expect(daaOpeningProgress(400, 800)).toBe(.5);
    expect(daaOpeningProgress(-200, 800)).toBe(0);
    expect(daaOpeningProgress(1000, 800)).toBe(1);
  });
});