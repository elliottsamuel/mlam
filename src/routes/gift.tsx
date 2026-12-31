import { useEffect, useState, type FormEvent } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { submitMlamSignup } from '@/lib/mlam-signup.functions';
import { liveEmailSchema } from '@/lib/live';
import { createFileRoute } from '@tanstack/react-router';
import { track } from '@/lib/track';
import mysticCard from '@/assets/mlam/calligrapher-mystic-card.webp.asset.json';
import rebel from '@/assets/mlam/brand-punk.webp';
import '@fontsource/caveat/400.css';
import '@/mlam.css';
import '@/gift.css';

// The bonus ticket, as an invitation the buyer shares with the person they’re giving it to.
// Draft words for Mystic to change.

export const Route = createFileRoute('/gift')({
  head: () => ({
    meta: [
      { title: 'Come with me · Market like a Mystic' },
      { name: 'description', content: 'A friend has a seat for you in Market like a Mystic, a 5-week program on a new approach to marketing, starting January 11, 2027.' },
      { property: 'og:title', content: 'Come with me to Market like a Mystic' },
      { property: 'og:description', content: 'A friend has a seat for you. A 5-week program on a new approach to marketing, starting January 11, 2027.' },
      { name: 'robots', content: 'noindex' },
    ],
  }),
  component: GiftPage,
});

function GiftPage() {
  const [shared, setShared] = useState('');
  // The giver arrives from the enroll page with ?giver; the link they share is the plain one, so the friend never sees this note.
  const [giver, setGiver] = useState(false);
  useEffect(() => { setGiver(new URLSearchParams(window.location.search).has('giver')); }, []);
  const url = typeof window === 'undefined' ? '' : `${window.location.origin}${import.meta.env.BASE_URL}gift/`;
  const share = async () => {
    track('gift_share');
    const data = { title: 'Come with me to Market like a Mystic', text: 'I have a seat in Market like a Mystic to give to someone I believe in, and I thought of you. Here’s your invitation:', url };
    try {
      if (navigator.share) { await navigator.share(data); return; }
      await navigator.clipboard.writeText(url);
      setShared('Link copied. Paste it in a message to your friend.');
    } catch { /* closed the share sheet */ }
  };
  return <main className="mlam-page gift-page">
    {giver && <section className="gift-giver" aria-label="For the person giving this seat">
      <p className="gift-giver-tag">Your bonus seat</p>
      <p>This is the invitation you get to send to a friend. Send it to someone you’d love to go through this with, or just ask if they’re interested.</p>
      <button type="button" className="gift-share" onClick={share}>Send this invitation</button>
      <p className="gift-shared" aria-live="polite">{shared}</p>
    </section>}

    <article className="gift-card" aria-labelledby="gift-title">
      <img className="gift-art" src={mysticCard.url} alt="A hand-lettered Mystic card" width={480} height={680} />
      <p className="gift-tag">You’re invited</p>
      <h1 id="gift-title">Come with me to <span>Market like a Mystic</span></h1>
      <div className="gift-letter">
        <p>Hi friend,</p>
        <p>I just signed up for Market like a Mystic, a 5-week program on a new approach to marketing, starting January 11, 2027. The host gifted me an extra seat to give to someone I believe in, and I thought of you.</p>
        <p>It’s about finding your <em>Mystic Message</em>: who you are at a deeper level, how you show up, and how you’re seen. Then we put it to work in real marketing, together, during the program.</p>
        <p>I’m so excited about it, and I’d love for us to go through it together: to cheer each other on, trade ideas, and grow what we’re each building side by side.</p>
        <p className="gift-from">Your friend</p>
      </div>

      <dl className="gift-receipt" aria-label="Gift receipt">
        <div><dt>Admit</dt><dd>One</dd></div>
        <div><dt>Program</dt><dd>Market like a Mystic</dd></div>
        <div><dt>Starts</dt><dd>January 11, 2027</dd></div>
        <div><dt>Length</dt><dd>5 weeks</dd></div>
        <div className="gift-paid"><dt>Paid</dt><dd>In full, with love</dd></div>
      </dl>

      <GiftClaim />
    </article>

    <a className="gift-home" href={import.meta.env.BASE_URL} target="_blank" rel="noopener"><img src={rebel} alt="" width={1080} height={1350} />See what the program is about</a>
  </main>;
}

// The friend claims the seat with their email: it goes to the existing Kit form, marked “gift-claim”.
// Follows patterns/forms-on-phones.md: no focus moves, the keyboard stays up, errors glow instead of grabbing focus.
function GiftClaim() {
  const send = useServerFn(submitMlamSignup);
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'saving' | 'done'>('idle');
  const [error, setError] = useState('');
  const submit = async (event: FormEvent) => {
    event.preventDefault(); if (state === 'saving') return;
    const parsed = liveEmailSchema.safeParse(email);
    if (!parsed.success) { setError('Please enter a valid email address.'); return; }
    setState('saving'); setError('');
    try {
      await send({ data: { email: parsed.data, firstName: firstName.trim() || undefined, formId: 'gift-claim', source: 'mlam-gift' } });
      setState('done'); track('gift_claim');
    } catch { setState('idle'); setError('We couldn’t save your email. Please try again.'); }
  };
  if (state === 'done') return <div className="gift-claimed" role="status"><b>Your seat is saved.</b><span>We’ll send you more details about the program shortly.</span><span>You’ve also been added to <i>Align with your desire</i>, a free 5-day mini course, so you can get a head start before we begin.</span></div>;
  return <form className="gift-form" onSubmit={submit} noValidate>
    <label htmlFor="gift-name">Your first name <span className="mlam-optional">(optional)</span></label>
    <input id="gift-name" className="gift-name-input" type="text" autoComplete="given-name" autoCapitalize="words" maxLength={60} placeholder="First name" value={firstName} onChange={e => setFirstName(e.target.value)} disabled={state === 'saving'} />
    <label htmlFor="gift-email">Claim your seat with your email</label>
    <div className="gift-form-row">
      <input id="gift-email" type="email" inputMode="email" autoComplete="email" enterKeyHint="send" autoCapitalize="off" spellCheck={false} placeholder="you@example.com" value={email} aria-invalid={error ? true : undefined} aria-describedby={error ? 'gift-email-error' : undefined} data-error={error ? true : undefined} onChange={e => { setEmail(e.target.value); if (error) setError(''); }} />
      <button type="submit" disabled={state === 'saving'}>{state === 'saving' ? 'Saving…' : 'Claim my seat'}</button>
    </div>
    <p className="gift-form-error" id="gift-email-error" aria-live="polite">{error}</p>
  </form>;
}
