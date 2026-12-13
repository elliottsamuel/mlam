import * as React from "react";
import { Body, Button, Container, Head, Heading, Html, Preview, Text } from "@react-email/components";
import type { TemplateEntry } from "./registry";
import { getNextCall } from "../call-schedule";

function LiveWelcome({ callLabel = getNextCall().label, pending = Boolean(getNextCall().pending) }: { callLabel?: string; pending?: boolean }) {
  return <Html lang="en"><Head /><Preview>Your meditation and the next free live call with Mystic.</Preview>
    <Body style={{ backgroundColor: '#ffffff' }}><Container>
      <Text>The Mystic Method</Text>
      <Heading>You’re in.</Heading>
      <Text>Take five minutes for yourself. Your free guided relaxation meditation is ready whenever you are.</Text>
      <Button href="https://mysticmethod.com/relax">Listen to the five-minute meditation</Button>
      <Heading as="h2">Your free Mystic Method call</Heading>
      <Text>{callLabel}</Text>
      <Text>{pending ? 'You’re subscribed for the next call announcement.' : 'Your place is saved for a free call to learn The Mystic Method with Mystic—a simple 5-step framework for doing your best creative work.'}</Text>
      <Text>Bring a creative challenge you’re currently working on. Mystic will teach you a framework for solving it with greater creativity.</Text>
      <Text><a href="https://mysticmethod.com/callprep">Prepare for the call and find the joining link here.</a> If the link isn’t available yet, check back closer to the call.</Text>
      <Text>—Mystic</Text>
    </Container></Body>
  </Html>;
}

export const template = {
  component: LiveWelcome,
  subject: "You’re in: your free Mystic Method call",
  displayName: "Live invitation welcome",
  previewData: {},
} satisfies TemplateEntry;