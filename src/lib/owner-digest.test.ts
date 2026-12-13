import { describe, expect, it, vi } from "vitest";
import { digestWindow, reportable, submittedFields, summarizeEvents, REPORT_TABLES } from "./owner-digest";

describe("daily owner reporting", () => {
  it("includes private MLAM form attribution with the subscriber email in the owner report", () => {
    expect(REPORT_TABLES).toContain('mlam_call_signups');
    expect(submittedFields({ email: 'student@example.com', form_id: 'mlam-after-testimonials', source: 'instagram' })).toEqual([{ label: 'email', value: 'student@example.com' }, { label: 'form id', value: 'mlam-after-testimonials' }, { label: 'source', value: 'instagram' }]);
  });
  it("reports precisely the prior 24 hours at Pacific midnight in winter", () => {
    expect(digestWindow(new Date("2026-11-10T08:05:20Z"))).toEqual({ start: "2026-11-09T08:00:00.000Z", end: "2026-11-10T08:00:00.000Z", previousStart: "2026-11-08T08:00:00.000Z", key: "2026-11-10" });
    expect(digestWindow(new Date("2026-11-10T07:05:00Z"))).toBeNull();
  });
  it("uses Pacific midnight in summer without an extra email", () => {
    expect(digestWindow(new Date("2027-06-10T07:05:00Z"))?.end).toBe("2027-06-10T07:00:00.000Z");
    expect(digestWindow(new Date("2027-06-10T08:05:00Z"))).toBeNull();
  });
  it("excludes creator signups and verification text", () => {
    process.env["OWNER_EMAIL"] = "owner@example.com";
    expect(reportable({ email: "OWNER@example.com" }, "waitlist_signups")).toBe(false);
    delete process.env["OWNER_EMAIL"];
    expect(reportable({ note: "Internal verification replay note" }, "experience_notes")).toBe(false);
  });
  it("keeps unshared replay notes private", () => {
    expect(reportable({ note: "My private thought", share_with_mystic: false, share_with_students: false }, "replay_notes")).toBe(false);
    expect(reportable({ note: "Please share", share_with_mystic: true }, "replay_notes")).toBe(true);
  });
  it("includes submitted text including nested extra answers without session IDs", () => {
    expect(submittedFields({ details: "I want to change careers", extra: { challenge: "Confidence" }, session_id: "private" })).toEqual([{ label: "details", value: "I want to change careers" }, { label: "extra", value: '{\n  "challenge": "Confidence"\n}' }]);
  });
  it("pairs signup completions with observed traffic and conversion", () => {
    const event = { session_id: "visit-1", path: "/live", device: "mobile", referrer: null, properties: {}, created_at: "2026-11-10T01:00:00Z" };
    const report = summarizeEvents([{ ...event, event_name: "live_invitation_viewed" }, { ...event, event_name: "signup_completed", properties: { returning: false } }]);
    expect(report.pages[0]).toEqual({ path: "/live", views: 1, visits: 1, completions: 1, newCompletions: 1, conversion: "100.0%" });
  });
  it("does not send an individual owner signup email", async () => {
    const sender = vi.fn();
    vi.doMock("./email-templates/send-email", () => ({ sendTemplateEmail: sender }));
    const { notifyOwner } = await import("./owner-alert.server");
    await notifyOwner({ kind: "signup", email: "student@example.com" });
    expect(sender).not.toHaveBeenCalled();
    vi.doUnmock("./email-templates/send-email");
  });
});