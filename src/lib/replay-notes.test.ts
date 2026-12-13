import { describe, expect, it } from "vitest";
import { noteDelivery, replayNoteSchema, replayTimestamp, REPLAY_ID, REPLAYS } from "./replay-notes";

describe("private replay notes", () => {
  it("orders November 10 Visualize before November 9 Clarify", () => {
    expect(REPLAYS.map(replay => [replay.id, replay.date])).toEqual([
      ["visualize-2026-11-10", "2026-11-10"], ["clarify-2026-11-09", "2026-11-09"],
    ]);
    expect(REPLAYS[0].storageKey).not.toBe(REPLAYS[1].storageKey);
  });
  it("accepts Visualize notes only within its own recording", () => {
    const input = { id: "c44ed75e-cad9-4277-a877-9f5a77c561cc", sessionId: "d44ed75e-cad9-4277-a877-9f5a77c561cc", replayId: "visualize-2026-11-10", note: "My takeaway", shareWithMystic: false, videoSeconds: 3366 };
    expect(replayNoteSchema.parse(input).replayId).toBe("visualize-2026-11-10");
    expect(replayNoteSchema.safeParse({ ...input, videoSeconds: 3367 }).success).toBe(false);
    expect(replayNoteSchema.safeParse({ ...input, replayId: "unknown" }).success).toBe(false);
  });
  it("emails a copy when an email is included", () => {
    expect(noteDelivery({ email: "visitor@example.com", shareWithMystic: false })).toEqual({ copy: true, owner: false });
  });
  it("shares with Mystic only with email and permission", () => {
    expect(noteDelivery({ email: "visitor@example.com", shareWithMystic: true }).owner).toBe(true);
    expect(noteDelivery({ shareWithMystic: true }).owner).toBe(false);
  });
  it("supports notes without an email", () => {
    expect(replayNoteSchema.parse({ id: "c44ed75e-cad9-4277-a877-9f5a77c561cc", sessionId: "d44ed75e-cad9-4277-a877-9f5a77c561cc", replayId: REPLAY_ID, note: "My takeaway", shareWithMystic: false }).note).toBe("My takeaway");
  });
  it("keeps student sharing off unless explicitly selected", () => {
    const input = { id: "c44ed75e-cad9-4277-a877-9f5a77c561cc", sessionId: "d44ed75e-cad9-4277-a877-9f5a77c561cc", replayId: REPLAY_ID, note: "My takeaway", shareWithMystic: false };
    expect(replayNoteSchema.parse(input).shareWithStudents).toBe(false);
    expect(replayNoteSchema.parse({ ...input, shareWithStudents: true }).shareWithStudents).toBe(true);
  });
  it("stores a concrete playback timestamp and rejects points outside the recording", () => {
    const input = { id: "c44ed75e-cad9-4277-a877-9f5a77c561cc", sessionId: "d44ed75e-cad9-4277-a877-9f5a77c561cc", replayId: REPLAY_ID, note: "My takeaway", shareWithMystic: false, videoSeconds: 125 };
    expect(replayNoteSchema.parse(input).videoSeconds).toBe(125);
    expect(replayTimestamp(125)).toBe("2:05");
    expect(replayNoteSchema.safeParse({ ...input, videoSeconds: -1 }).success).toBe(false);
    expect(replayNoteSchema.safeParse({ ...input, videoSeconds: 3822 }).success).toBe(false);
  });
});