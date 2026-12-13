import * as React from "react";
import { Body, Container, Head, Heading, Hr, Html, Preview, Text } from "@react-email/components";
import type { TemplateEntry } from "./registry";
import type { summarizeEvents } from "../owner-digest";

export interface DigestProps {
  period?: string;
  metrics?: ReturnType<typeof summarizeEvents>;
  previous?: { visits: number; views: number; signups: number };
  signups?: number;
  uniqueEmails?: number;
  forms?: { name: string; entries: { time: string; fields: { label: string; value: string }[] }[] }[];
}
function OwnerDailyDigest({ period = "Prior 24 hours", metrics, previous, signups = 0, uniqueEmails = 0, forms = [] }: DigestProps) {
  const delta = (current: number, prior: number) => `${current - prior >= 0 ? "+" : ""}${current - prior} vs prior 24h`;
  return <Html lang="en"><Head /><Preview>{`${signups} signup records; ${metrics?.visits ?? 0} tracked visits. Your daily Mystic Method report.`}</Preview>
    <Body style={{ backgroundColor: "#ffffff", color: "#193c35", fontFamily: "Arial, sans-serif" }}><Container style={{ maxWidth: "680px", padding: "28px 24px" }}>
      <Heading>The Mystic Method daily report</Heading><Text>{period}</Text>
      <Heading as="h2" style={{ fontSize: "22px" }}>At a glance</Heading>
      <Text><strong>{signups} signup records · {uniqueEmails} distinct email addresses</strong>{previous ? ` (${delta(signups, previous.signups)})` : ""}<br />
        {metrics?.visits ?? 0} tracked visits{previous ? ` (${delta(metrics?.visits ?? 0, previous.visits)})` : ""}<br />
        {metrics?.views ?? 0} instrumented page views{previous ? ` (${delta(metrics?.views ?? 0, previous.views)})` : ""}<br />
        {forms.reduce((n, f) => n + f.entries.length, 0)} saved form submissions included below.</Text>
      <Text style={{ fontSize: "12px" }}>Visits are browser sessions, not unique people. Traffic uses the site's existing opt-in tracking, not the Analytics tab's full traffic totals. Only pages with view tracking are counted; uninstrumented pages (including DAA and Replays) have no traffic denominator. Signup records may include a refreshed practice signup. Creator/test entries are excluded where identifiable. Conversion below means recorded signup completions divided by tracked page visits; it includes returning check-ins, not exclusively new people.</Text>
      <Heading as="h2" style={{ fontSize: "22px" }}>Pages & conversion</Heading>
      {metrics?.pages.map(p => <Text key={p.path}><strong>{p.path}</strong><br />{p.visits} visits · {p.views} views · {p.completions} signup completions ({p.newCompletions} not marked returning) · {p.conversion} conversion</Text>)}
      <Heading as="h2" style={{ fontSize: "22px" }}>Acquisition sources</Heading>
      {metrics?.sources.map(s => <Text key={s.source}><strong>{s.source}</strong>: {s.visits} tracked visits · {s.completions} completions · {s.conversion} conversion</Text>)}
      <Heading as="h2" style={{ fontSize: "22px" }}>Devices & activity</Heading>
      <Text>{metrics?.devices.map(d => `${d.device}: ${d.visits} visits`).join(" · ") || "No tracked visits."}</Text>
      {Object.entries(metrics?.milestones ?? {}).sort((a, b) => b[1] - a[1]).map(([name, count]) => <Text key={name} style={{ fontSize: "13px", margin: "5px 0" }}>{name.replaceAll("_", " ")}: {count}</Text>)}
      <Hr /><Heading as="h2" style={{ fontSize: "22px" }}>Saved form submissions</Heading>
      <Text style={{ fontSize: "12px" }}>Full submitted answers are included below. Session identifiers are omitted. Replay notes are included only when shared with Mystic or other students; private unshared notes and unsent local journal entries are not reported. This is a private owner report—please treat names, addresses and personal answers confidentially.</Text>
      {forms.map(form => <React.Fragment key={form.name}><Heading as="h3" style={{ fontSize: "18px" }}>{form.name} ({form.entries.length})</Heading>{form.entries.length ? form.entries.map((entry, index) => <React.Fragment key={index}><Text style={{ fontSize: "12px" }}>{entry.time}</Text>{entry.fields.map(field => <Text key={field.label} style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", fontSize: "14px" }}><strong>{field.label}:</strong>{"\n"}{field.value}</Text>)}<Hr /></React.Fragment>) : <Text>No submissions.</Text>}</React.Fragment>)}
    </Container></Body></Html>;
}
export const template = { component: OwnerDailyDigest, subject: (data: Record<string, unknown>) => `The Mystic Method daily report—${data["period"] ?? "prior 24 hours"}`, displayName: "Daily owner report", to: "guide@midlife-mystic.com", previewData: { period: "Mon, Nov 9 · prior 24 hours", signups: 8, uniqueEmails: 7 } } satisfies TemplateEntry;