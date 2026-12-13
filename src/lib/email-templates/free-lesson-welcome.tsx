import * as React from "react";
import { Body, Container, Head, Heading, Html, Preview, Text } from "@react-email/components";
import type { TemplateEntry } from "./registry";

const main = { backgroundColor: "#ffffff", fontFamily: "Arial, sans-serif", color: "#1f1a24" };
const container = { padding: "28px 24px", maxWidth: "560px" };
const callBox = { padding: "16px 18px", borderRadius: "12px", backgroundColor: "#f6f0ff", margin: "20px 0" };

function FreeLessonWelcome() {
  return <Html lang="en" dir="ltr"><Head /><Preview>Your free sample lesson is on its way, plus a free call this Friday.</Preview>
    <Body style={main}><Container style={container}>
      <Text>Market Like a Mystic</Text>
      <Heading>Thank you for your interest.</Heading>
      <Text>I’m so glad you want a taste of Market Like a Mystic. I’m still putting the finishing touches on the free sample lesson, and I’ll send it to you shortly.</Text>
      <Text style={callBox}><strong>In the meantime, join my free call this Friday, December 4, at 10:30 a.m. PST.</strong><br />The topic: how to get more business over the holidays. I’ll send you the link before the call.</Text>
      <Text>—Mystic</Text>
    </Container></Body>
  </Html>;
}

export const template = {
  component: FreeLessonWelcome,
  subject: "Your free Market Like a Mystic lesson is on its way",
  displayName: "Free sample lesson welcome",
  previewData: {},
} satisfies TemplateEntry;
