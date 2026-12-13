import { z } from "zod";
import { getNextCall } from "./call-schedule";

export const PROGRAM_START = "2026-10-26";
export const PROGRAM_DAYS = 5;
export const practiceEmailSchema = z.string().trim().email("Please enter a valid email address.").max(255);
export const practiceAnswerSchema = z.string().trim().min(1, "Give yourself a few words before continuing.").max(4000);
export const practiceSteps = [
  { key: "goal", label: "Your goal", title: "If the sky were the limit, what would you like to move toward?", prompt: "Your goal", placeholder: "In the next month, I’d love to…", landscape: "trail" },
  { key: "feeling", label: "How it would feel", title: "How would it feel?", prompt: "How it would feel", placeholder: "I’d feel…", landscape: "lake" },
  { key: "present", label: "Where you are now", title: "Where are you right now?", prompt: "Where you are right now", placeholder: "Right now…", landscape: "sky" },
] as const;
export type PracticeAnswers = Record<(typeof practiceSteps)[number]["key"], string>;
export const emptyPracticeAnswers: PracticeAnswers = { goal: "", feeling: "", present: "" };
/** Fallback phrase for headlines when the AI summary is unavailable. */
export function goalPhrase(goal: string) {
  const t = goal.trim().replace(/^(in the next month|by this time next month|over the next month|in my business|in my life)[, ]*/i, "").replace(/^i[’']?d (love|like) (for us )?to\s+/i, "").replace(/^i want to\s+/i, "").replace(/[.!?]+$/, "");
  const words = t.split(/\s+/);
  return words.length > 14 ? words.slice(0, 14).join(" ") + "…" : t;
}
export function practiceReport(answers: PracticeAnswers) {
  return ["THE MYSTIC METHOD", "", ...practiceSteps.flatMap(step => [step.label, answers[step.key], ""]), getNextCall().pending ? getNextCall().label : `Free live workshop begins ${getNextCall().dayLabel}.`].join("\n");
}
