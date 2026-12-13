import * as React from 'react'
import { Font, Text } from '@react-email/components'

// Handwritten "–Mystic" sign-off shared by every app email.
export const SignatureFont = () => (
  <Font
    fontFamily="Nothing You Could Do"
    fallbackFontFamily="Georgia"
    webFont={{ url: 'https://fonts.gstatic.com/s/nothingyoucoulddo/v21/oY1B8fbBpaP5OX3DtrRYf_Q2BPB1SnfZb3OOnVs.woff2', format: 'woff2' }}
    fontWeight={400}
    fontStyle="normal"
  />
)

export const Signature = ({ lead }: { lead?: string }) => (
  <>
    {lead ? <Text style={leadStyle}>{lead}</Text> : null}
    <Text style={sig}>–Mystic</Text>
  </>
)

const leadStyle = { fontSize: '16px', lineHeight: '1.6', margin: '28px 0 4px', color: '#5c5247' }
const sig = { fontFamily: '"Nothing You Could Do", "Bradley Hand", "Segoe Script", cursive', fontSize: '28px', lineHeight: '1.3', margin: '0', color: '#1d1a17' }
