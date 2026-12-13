import * as React from 'react'
import { Body, Button, Container, Head, Html, Preview, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'
import { Signature, SignatureFont } from './signature'

const CallPrepReminder = () => (
  <Html lang="en" dir="ltr">
    <Head><SignatureFont /></Head>
    <Preview>Everything you need to get ready for today’s call.</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={brand}>THE MYSTIC METHOD</Text>
        <Text style={text}>Hey, Mystic here. I put together this page with information about how to prepare for today’s call. I can’t wait to teach you The Mystic Method.</Text>
        <Button href="https://mysticmethod.com/callprep" style={button}>Prepare for today’s call</Button>
        <Signature lead="See you soon," />
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: CallPrepReminder,
  subject: 'How to prepare for today’s call',
  displayName: 'Call prep reminder',
  previewData: {},
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Georgia, serif', color: '#1d1a17' }
const container = { padding: '32px 24px', maxWidth: '560px' }
const brand = { fontSize: '12px', letterSpacing: '3px', color: '#ED248E', fontWeight: 700, margin: '0 0 20px' }
const text = { fontSize: '18px', lineHeight: '1.6', margin: '0 0 24px' }
const button = { backgroundColor: '#ED248E', color: '#ffffff', borderRadius: '999px', padding: '18px 32px', fontSize: '18px', fontFamily: 'Arial, sans-serif', fontWeight: 700, textDecoration: 'none' }
