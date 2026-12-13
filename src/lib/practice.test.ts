import { describe, expect, it } from "vitest";
import { PROGRAM_DAYS, PROGRAM_START, practiceReport, emptyPracticeAnswers, practiceSteps, goalPhrase } from "./practice";

describe("practice program", () => {
  it("starts Monday October 26 2026", () => {
    expect(PROGRAM_START).toBe("2026-10-26");
    expect(new Date(`${PROGRAM_START}T12:00:00Z`).getUTCDay()).toBe(1);
  });
  it("runs for five days", () => { expect(PROGRAM_DAYS).toBe(5); });
  it("has exactly three steps: goal, feeling, present", () => { expect(practiceSteps.map(s => s.key)).toEqual(["goal", "feeling", "present"]); });
  it("strips lead-ins from the goal phrase", () => { expect(goalPhrase("By this time next month, I’d love to land three clients.")).toBe("land three clients"); });
  it("reflects all three answers without inventing interpretation", () => {
    const answers = { goal: "Three clients", feeling: "Calm", present: "One client" };
    const report = practiceReport(answers);
    for (const answer of Object.values(answers)) expect(report).toContain(answer);
    expect(practiceReport(emptyPracticeAnswers)).not.toContain("Three clients");
  });
});