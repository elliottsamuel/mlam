import { createFileRoute } from '@tanstack/react-router';
import { EnrollPage, type EnrollOffer } from '@/components/enroll-page';

const offer: EnrollOffer = {
  variant: 'private',
  kicker: 'Market like a Mystic · One on one',
  headline: 'Your brand, as an expression of your deeper self.',
  signature: 'Just us.',
  intro: 'I’ll work with you one on one over 5 weeks, to craft your own unique and authentic marketing strategy, coach you through producing content, and help you find new avenues for connecting with your ideal audience that allow your brand to become an expression of your deeper self.',
  availability: 'Only 5 slots available',
  includes: [
    '5 weeks of private one-on-one sessions with Mystic',
    'A private rapid transformational hypnotherapy session with a board certified clinical hypnotherapist.',
    'A full human design chart reading with a certified human design analyst, which you’ll be able to put into practice during the program',
    '1-year of Mystic Method Membership, which includes replays of this and other programs I’ll host in 2027, guided transformational experiences, and live events.',
  ],
  price: '$10,000',
  priceNote: 'January 2027',
  cta: 'Enroll one on one',
  paymentUrl: 'https://buy.stripe.com/bJe00j6KZbPWbOb4MF7ok01',
};

export const Route = createFileRoute('/private')({
  head: () => ({
    meta: [
      { title: 'Market like a Mystic — One on one | $10,000' },
      { name: 'description', content: 'Work one on one with The Midlife Mystic over 5 weeks to craft your authentic marketing strategy. Only 5 slots available, January 2027.' },
      { property: 'og:title', content: 'Market like a Mystic — One on one' },
      { property: 'og:description', content: '5 weeks of private coaching to make your brand an expression of your deeper self. Only 5 slots.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary' },
    ],
  }),
  component: () => <EnrollPage offer={offer} />,
});
