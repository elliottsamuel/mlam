import { describe, expect, it } from "vitest";
import { liveSignupRecord, MEDITATION_MINUTES } from "./live";
import { getNextCall } from "./call-schedule";

describe("live invitation signup", () => {
  it("announces the Thursday November 5 call at noon PST consistently", () => {
    const call = getNextCall(Date.parse("2026-11-05T20:00:00Z"));
    expect(call.shortLabel).toBe("Thursday, Nov 5, noon PST");
    expect(call.label).toBe("Thursday, November 5, 2026 at noon PST");
    expect(call.dayLabel).toBe("Thursday, November 5");
    expect(call.timeLabel).toBe("noon PST");
  });
  it("uses the current Zoom joining link", () => {
    expect(getNextCall(Date.parse("2026-11-05T20:00:00Z")).link).toBe("https://us06web.zoom.us/j/84736201462?pwd=ds4KwM6KaA4rCfClz7m312MjBHyxDp.1");
  });
  it("saves only the normalized email and supported signup category, not personal answers", () => {
    expect(liveSignupRecord("  Visitor@Example.com  ")).toEqual({ email: "visitor@example.com", interest: "general" });
  });
  it("requires a valid email before granting signup", () => {
    expect(() => liveSignupRecord("")).toThrow();
    expect(() => liveSignupRecord("not-an-email")).toThrow();
  });
  it("offers the requested five-minute meditation", () => {
    expect(MEDITATION_MINUTES).toBe(5);
  });
});