import { practiceEmailSchema } from "./practice";

export const liveEmailSchema = practiceEmailSchema;
// Existing waitlist category; /live attribution stays in privacy-safe signup events.
export const LIVE_SIGNUP_INTEREST = "general";
export const MEDITATION_MINUTES = 5;

export function liveSignupRecord(email: string) {
  return { email: liveEmailSchema.parse(email).toLowerCase(), interest: LIVE_SIGNUP_INTEREST };
}