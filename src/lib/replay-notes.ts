import { z } from "zod";

export const REPLAYS = [
  { id: "visualize-2026-11-10", title: "Step 2: Visualize", date: "2026-11-10", dateLabel: "Tue, November 10th, 2026", duration: 3366, storageKey: "mm-replay-visualize-notes" },
  { id: "clarify-2026-11-09", title: "Step 1: Clarify", date: "2026-11-09", dateLabel: "Mon, November 9th, 2026", duration: 3821, storageKey: "mm-replay-clarify-notes" },
] as const;
export type Replay = (typeof REPLAYS)[number];
export const replayIdSchema = z.enum(["clarify-2026-11-09", "visualize-2026-11-10"]);
export function getReplay(id: string) { return REPLAYS.find(replay => replay.id === id) ?? REPLAYS[1]; }
export const REPLAY_ID = "clarify-2026-11-09";
export const REPLAY_TITLE = "Step 1: Clarify—November 9, 2026";
export const REPLAY_DURATION = 3821;
export function replayTimestamp(seconds: number) {
  const time = Math.min(REPLAY_DURATION, Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0)));
  return `${Math.floor(time / 60)}:${String(time % 60).padStart(2, "0")}`;
}
export const replayNoteSchema = z.object({
  id: z.string().uuid(),
  sessionId: z.string().uuid(),
  replayId: replayIdSchema,
  note: z.string().trim().min(1).max(4000),
  email: z.union([z.string().trim().email().max(255).transform(v => v.toLowerCase()), z.literal("")]).optional(),
  shareWithMystic: z.boolean(),
  videoSeconds: z.number().int().min(0).max(REPLAY_DURATION).default(0),
  shareWithStudents: z.boolean().default(false),
}).refine(data => data.videoSeconds <= getReplay(data.replayId).duration, { path: ["videoSeconds"], message: "Timestamp must be within this recording" });

export function noteDelivery(input: { email?: string | undefined; shareWithMystic: boolean }) {
  return { copy: Boolean(input.email), owner: Boolean(input.email) && input.shareWithMystic };
}