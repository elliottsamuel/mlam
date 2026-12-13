import * as React from "react";
import { Body, Container, Head, Heading, Html, Link, Preview, Text } from "@react-email/components";
import type { TemplateEntry } from "./registry";
import { REPLAY_ID, getReplay, replayTimestamp } from "../replay-notes";

function ReplayNoteOwner({ note = "", email = "", replayId = REPLAY_ID, videoSeconds = 0, sharedWithStudents = false }: { note?: string; email?: string; replayId?: string; videoSeconds?: number; sharedWithStudents?: boolean }) {
  return <Html lang="en"><Head /><Preview>A viewer shared a replay note with you.</Preview><Body style={{ backgroundColor: "#ffffff", fontFamily: "Arial, sans-serif" }}><Container style={{ padding: "32px 24px", maxWidth: "560px" }}>
    <Heading>A shared replay note</Heading><Text>{getReplay(replayId).title}—{getReplay(replayId).dateLabel}</Text><Link href={`https://mysticmethod.com/replays?r=${replayId}&t=${videoSeconds}`}>Video timestamp: {replayTimestamp(videoSeconds)}</Link><Text>From: {email}</Text><Text style={{ whiteSpace: "pre-wrap", lineHeight: "1.6" }}>{note}</Text><Text>The viewer chose to share this note with you. {sharedWithStudents ? "They also shared it with other students." : "It has not been shared with other students."}</Text>
  </Container></Body></Html>;
}
export const template = { component: ReplayNoteOwner, subject: "A viewer shared a replay note", displayName: "Shared replay note", to: "guide@midlife-mystic.com", previewData: { note: "My takeaway from the replay.", email: "viewer@example.com" } } satisfies TemplateEntry;