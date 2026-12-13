import * as React from 'react'
import { Body, Container, Head, Heading, Html, Preview, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'

interface Props { name?: string; email?: string; companySize?: string; programs?: string[]; note?: string }

const TeamInquiry = ({ name = '', email = '', companySize = '', programs = [], note }: Props) => (
  <Html lang="en"><Head /><Preview>{`Team inquiry from ${name}`}</Preview>
    <Body style={{ backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif' }}><Container style={{ padding: '20px 25px' }}>
      <Heading style={{ fontSize: '22px' }}>New team inquiry: Market like a Mystic</Heading>
      <Text><strong>Name:</strong> {name}</Text>
      <Text><strong>Email:</strong> <a href={`mailto:${email}`}>{email}</a></Text>
      <Text><strong>Company size:</strong> {companySize}</Text>
      <Text><strong>Interested in:</strong> {programs.join(', ')}</Text>
      {note ? <Text style={{ whiteSpace: 'pre-wrap' }}><strong>Note:</strong><br />{note}</Text> : null}
    </Container></Body>
  </Html>
)

export const template = {
  component: TeamInquiry,
  subject: (d: Record<string, any>) => `Team inquiry: ${d['name'] ?? ''} (${d['companySize'] ?? ''})`,
  displayName: 'Team inquiry (owner)',
  previewData: { name: 'Alex Rivera', email: 'alex@example.com', companySize: '50-500', programs: ['5 Weeks', '5 Days'], note: 'Offsite in March.' },
  to: 'guide@midlife-mystic.com',
} satisfies TemplateEntry
