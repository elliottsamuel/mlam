import * as React from "react";
import { Body, Button, Container, Head, Heading, Html, Preview, Text } from "@react-email/components";
import type { TemplateEntry } from "./registry";
import { MEMBERSHIP_SUBSCRIBE_URL } from "../pmf-program";

function DaaEnrollmentDetails() {
  return <Html lang="en"><Head /><Preview>How to join Design an App in 5 Weeks, plus your free guided meditation.</Preview>
    <Body><Container>
      <Text>The Mystic Method</Text>
      <Heading>Design an App in 5 Weeks</Heading>
      <Text>Hi,</Text>
      <Text>Thanks for your interest in Design an App in 5 Weeks. Here’s how it works.</Text>
      <Heading as="h2">The program</Heading>
      <Text>5 weeks, starting Monday, January 11th, 2027. Over the 5 weeks, I’ll personally walk you through the same process I’ve used to design apps used by millions, and that I’ve taught at Stanford University. It ensures that what you create solves a meaningful problem for your audience and moves you toward your most meaningful business goals. At the end of the 5 weeks, you’ll have an app ready to share with others to help you grow your business and support your mission in the world.</Text>
      <Heading as="h2">How to join</Heading>
      <Text>The program is part of Mystic Method Membership, which is managed through the Substack platform. To guarantee a spot in the program, subscribe today, then upgrade to paid membership.</Text>
      <Heading as="h2">Cost</Heading>
      <Text>Membership is $1,000/month. The program requires 2 months of membership, for a total cost of $2,000.</Text>
      <Heading as="h2">What’s included</Heading>
      <Text>The 5-week program, plus any weeks of membership before and after it, includes access to live workshops where I’ll help you solve the most pressing challenges in your business related to marketing and design.</Text>
      <Button href={MEMBERSHIP_SUBSCRIBE_URL}>Become a member →</Button>
      <Text style={{ fontSize: "13px" }}>Subscribe on Substack, then upgrade to the paid membership to guarantee your spot.</Text>
      <Text>Your free guided meditation: <a href="https://mysticmethod.com/relax">A Taste of Kumara</a></Text>
      <Text>-Mystic</Text>
    </Container></Body>
  </Html>;
}

export const template = {
  component: DaaEnrollmentDetails,
  subject: "Design an App in 5 Weeks: enrollment details",
  displayName: "DAA enrollment details",
  previewData: {},
} satisfies TemplateEntry;
