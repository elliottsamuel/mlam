import * as React from "react";
import { Body, Container, Head, Heading, Html, Preview, Text } from "@react-email/components";
import type { TemplateEntry } from "./registry";

interface Props { kind?: "signup" | "presenter" | "preorder"; email?: string; name?: string; source?: string; message?: string }

function OwnerAlert({ kind = "signup", email = "", name, source, message }: Props) {
  const title = kind === "presenter" ? "New presenter application" : kind === "preorder" ? "New course pre-order" : "New sign-up";
  return <Html lang="en"><Head /><Preview>{`${title}: ${email}`}</Preview>
    <Body style={{ backgroundColor: "#ffffff", fontFamily: "Arial, sans-serif" }}><Container style={{ padding: "20px 25px" }}>
      <Heading style={{ fontSize: "22px" }}>{title}</Heading>
      {name ? <Text><strong>Name:</strong> {name}</Text> : null}
      <Text><strong>Email:</strong> {email}</Text>
      {source ? <Text><strong>From:</strong> {source}</Text> : null}
      {message ? <Text style={{ whiteSpace: "pre-wrap" }}><strong>{kind === "signup" ? "Details:" : "Message:"}</strong><br />{message}</Text> : null}
      {email ? <Text><a href={`mailto:${email}`}>Reply to {email}</a></Text> : null}
    </Container></Body>
  </Html>;
}

export const template = {
  component: OwnerAlert,
  subject: (d: Record<string, any>) => d["kind"] === "preorder" ? `New course pre-order: ${d["email"]}` : d["kind"] === "presenter" ? `New presenter application: ${d["name"] ?? d["email"]}` : `New sign-up: ${d["email"]}`,
  displayName: "Owner alert",
  previewData: { kind: "presenter", email: "alex@example.com", name: "Alex", message: "I design gardens." },
  to: "guide@midlife-mystic.com",
} satisfies TemplateEntry;
