/** 1 p.m. PST on November 5, 2026. Explicit UTC avoids visitor time-zone differences. */
export const CALL_CHANGE_AT = Date.parse("2026-11-05T21:00:00Z");

const november5Call = {
  label: "Thursday, November 5, 2026 at noon PST",
  shortLabel: "Thursday, Nov 5, noon PST",
  dayLabel: "Thursday, November 5",
  timeLabel: "noon PST",
  link: "https://us06web.zoom.us/j/84736201462?pwd=ds4KwM6KaA4rCfClz7m312MjBHyxDp.1",
};
const tuesdayCall = {
  label: "Tuesday, November 10, 2026 at 10:00 a.m. PST",
  shortLabel: "Tuesday, Nov 10, 10:00 a.m. PST",
  dayLabel: "Tuesday, November 10",
  timeLabel: "10:00 a.m. PST",
  link: "https://us06web.zoom.us/j/82711864171?pwd=9iAdjZTCQPjj5YsXP3KO6pY0RtkY3A.1",
};
const wednesdayCall = {
  label: "Wednesday, November 11, 2026 at 10:00 a.m. PST",
  shortLabel: "Wednesday, Nov 11, 10:00 a.m. PST",
  dayLabel: "Wednesday, November 11",
  timeLabel: "10:00 a.m. PST",
  link: "https://us06web.zoom.us/j/85957970541?pwd=DPvwzXG4y4DiLBEtfMpzT7YMadVLKk.1",
};
const thursday12Call = {
  label: "Thursday, November 12, 2026 at 10:00 a.m. PST",
  shortLabel: "Thursday, Nov 12, 10:00 a.m. PST",
  dayLabel: "Thursday, November 12",
  timeLabel: "10:00 a.m. PST",
  link: "https://us06web.zoom.us/j/83187651322?pwd=ade0mz8dlmJL2gKyhrbYy4ufmP9ucA.1",
};
const friday13Call: ScheduledCall = {
  label: "Friday, November 13, 2026 at 10:30 a.m. PST",
  shortLabel: "Friday, Nov 13, 10:30 a.m. PST",
  dayLabel: "Friday, November 13",
  timeLabel: "10:30 a.m. PST",
  link: null,
};
export type ScheduledCall = { label: string; shortLabel: string; dayLabel: string; timeLabel: string; link: string | null; pending?: boolean; expiresAt?: number };
export const CALL_PENDING_MESSAGE = "The next call will be announced shortly. Subscribe to be notified as soon as it is.";
export const CURRENT_CALL_EXPIRES_AT = Date.parse("2026-11-13T19:30:00Z");

/** Evaluate at use time, never at module load: long-lived pages and email workers stay current. */
export function getNextCall(now = Date.now()): ScheduledCall {
  if (now > CURRENT_CALL_EXPIRES_AT) return { label: CALL_PENDING_MESSAGE, shortLabel: CALL_PENDING_MESSAGE, dayLabel: "To be announced", timeLabel: "", link: null, pending: true };
  if (now < CALL_CHANGE_AT) return november5Call;
  if (now < Date.parse("2026-11-10T19:00:00Z")) return tuesdayCall;
  if (now < Date.parse("2026-11-11T19:00:00Z")) return wednesdayCall;
  return now < Date.parse("2026-11-12T19:00:00Z") ? thursday12Call : { ...friday13Call, expiresAt: CURRENT_CALL_EXPIRES_AT };
}