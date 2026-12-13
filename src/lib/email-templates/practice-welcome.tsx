import * as React from 'react'
import { Body, Button, Container, Head, Heading, Hr, Html, Preview, Section, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'
import { Signature, SignatureFont } from './signature'
import { getNextCall } from '../call-schedule'

interface Props {
  toward?: string
  goal?: string
  feeling?: string
  present?: string
  siteUrl?: string
  callLabel?: string
}

const PracticeWelcome = ({ toward, goal, feeling, present, siteUrl = 'https://mysticmethod.com', callLabel = getNextCall().label }: Props) => (
  <Html lang="en" dir="ltr">
    <Head><SignatureFont /></Head>
    <Preview>You did step one. Your next free call: {callLabel}.</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={brand}>THE MYSTIC METHOD</Text>
        <Heading style={h1}>Congratulations. You’re already on your way{toward ? ` toward ${toward}` : ''}.</Heading>
        <Text style={text}>You just did step one of The Mystic Method: naming where you want to go. Here’s what you shared, so you can come back to it anytime.</Text>
        {goal ? <Section style={card}><Text style={label}>Your goal</Text><Text style={answer}>{goal}</Text></Section> : null}
        {feeling ? <Section style={card}><Text style={label}>How it will feel</Text><Text style={answer}>{feeling}</Text></Section> : null}
        {present ? <Section style={card}><Text style={label}>Where you are right now</Text><Text style={answer}>{present}</Text></Section> : null}
        <Hr style={hr} />
        <Heading as="h2" style={h2}>Join the free Mystic Method call</Heading>
        <Text style={text}>The Mystic Method is a simple 5-step process for finding an intuitive path towards your goals that blends practical business skills with mystical teachings. Join Mystic to gain clarity, explore new possibilities, and see a path forward.</Text>
        <Text style={text}>{getNextCall().pending ? callLabel : `Our next call is ${callLabel}. Can’t make it live? Become a Mystic Method member for access to the replays.`}</Text>
        <Hr style={hr} />
        <Text style={text}>What you want to feel is available to you right now. Use this meditation daily to embody it—and it will become yours.</Text>
        <Button href={`${siteUrl}/relax`} style={button}>Get the 5-minute guided meditation</Button>
        <Text style={{ ...text, marginTop: '18px' }}><a href={`${siteUrl}/callprep`} style={{ color: '#ED248E', textDecoration: 'underline' }}>Click here for information about preparing for a Mystic Method session.</a></Text>
        <Signature lead="See you on the call," />
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: PracticeWelcome,
  subject: 'You did step one—your Mystic Method call details',
  displayName: 'Practice welcome',
  previewData: { toward: 'landing five private clients', goal: 'Land five private clients this month.', feeling: 'Confident and free.', present: 'I have two clients and a clear offer.' },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Georgia, serif', color: '#1d1a17' }
const container = { padding: '32px 24px', maxWidth: '560px' }
const brand = { fontSize: '12px', letterSpacing: '3px', color: '#ED248E', fontWeight: 700, margin: '0 0 20px' }
const h1 = { fontSize: '28px', lineHeight: '1.25', margin: '0 0 16px' }
const h2 = { fontSize: '21px', margin: '0 0 10px' }
const text = { fontSize: '16px', lineHeight: '1.6', margin: '0 0 14px' }
const card = { backgroundColor: '#fbf6ea', borderRadius: '12px', padding: '12px 16px', margin: '0 0 10px' }
const label = { fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase' as const, color: '#8a7b66', margin: '0 0 4px', fontFamily: 'Arial, sans-serif' }
const answer = { fontSize: '16px', lineHeight: '1.5', margin: 0, whiteSpace: 'pre-wrap' as const }
const hr = { borderColor: '#eee3cf', margin: '24px 0' }
const button = { backgroundColor: '#ED248E', color: '#ffffff', borderRadius: '999px', padding: '14px 24px', fontSize: '16px', fontFamily: 'Arial, sans-serif', fontWeight: 700, textDecoration: 'none' }
