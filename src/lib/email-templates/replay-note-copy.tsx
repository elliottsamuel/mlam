import * as React from "react";
import { Body, Container, Head, Heading, Html, Link, Preview, Text } from "@react-email/components";
import type { TemplateEntry } from "./registry";
import { REPLAY_ID, getReplay, replayTimestamp } from "../replay-notes";

function ReplayNoteCopy({ note = "", shared = false, sharedWithStudents = false, replayId = REPLAY_ID, videoSeconds = 0 }: { note?: string; shared?: boolean; sharedWithStudents?: boolean; replayId?: string; videoSeconds?: number }) {
  return <Html lang="en"><Head /><Preview>Your note from the replay.</Preview>
    <Body style={{ backgroundColor: "#ffffff", fontFamily: "Arial, sans-serif", color: "#0b2219" }}>
      <Container style={{ padding: "32px 24px", maxWidth: "560px" }}>
        <Text>The Mystic Method</Text><Heading>Your replay note</Heading><Text>{getReplay(replayId).title}—{getReplay(replayId).dateLabel}</Text>
        <Link href={`https://mysticmethod.com/replays?r=${replayId}&t=${videoSeconds}`}>Video timestamp: {replayTimestamp(videoSeconds)}</Link>
        <Text style={{ whiteSpace: "pre-wrap", fontSize: "18px", lineHeight: "1.6" }}>{note}</Text>
        <Text>{shared ? "You also chose to share this note with Mystic." : "This note hasn’t been shared with Mystic."} {sharedWithStudents ? "You also chose to share it with other students on the replay page." : "It hasn’t been shared with other students."}</Text>
        <Link href="https://mysticmethod.com/replays">Return to the replay and capture another note</Link>
        <Text>—Mystic</Text>
      </Container>
    </Body></Html>;
}

export const template = { component: ReplayNoteCopy, subject: "Your note from the replay", displayName: "Replay note copy", previewData: { note: "I can start by getting clear on what I want.", shared: true } } satisfies TemplateEntry;