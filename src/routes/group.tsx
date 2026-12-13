import { createFileRoute } from '@tanstack/react-router';
import { EnrollPage, type EnrollOffer } from '@/components/enroll-page';

const offer: EnrollOffer = {
  variant: 'group',
  kicker: 'Market like a Mystic · Group program',
  headline: 'Bring your message and your work to a larger audience.',
  signature: 'Together.',
  intro: 'Join the first group workshop of Market like a Mystic, and bring your message and your work to a larger audience.',
  includes: [
    'Weekly live interactive workshops with Mystic—multiple options offered to accommodate different time zones.',
    'Two guided hypnotherapy experiences in Week 3 with a licensed clinical hypnotherapist: Lake and River.',
    'A community of peers going through the journey with you, and a safe space to ask for help and support along the way.',
    '1-year of Mystic Method Membership, which includes replays of this and other programs I’ll host in 2027, guided transformational experiences, and live events.',
  ],
  price: '$2,000',
  priceNote: 'First workshop starts January 2027',
  cta: 'Enroll in the group program',
  paymentUrl: 'https://buy.stripe.com/28EaEX8T76vCcSf4MF7ok04',
  crossLabel: 'Prefer personal guidance? Work with Mystic one on one',
  crossHref: '/private',
};

export const Route = createFileRoute('/group')({
  head: () => ({
    meta: [
      { title: 'Market like a Mystic — Group program | $2,000' },
      { name: 'description', content: 'Join the first group workshop of Market like a Mystic. 5 weeks of live experiential workshops and guided hypnotherapy with The Midlife Mystic, starting January 2027.' },
      { property: 'og:title', content: 'Market like a Mystic — Group program' },
      { property: 'og:description', content: 'Bring your message and your work to a larger audience. 5-week group program, January 2027.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary' },
    ],
  }),
  component: () => <EnrollPage offer={offer} />,
});
