import { useEffect, useState } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { track } from '@/lib/track';
import mysticCard from '@/assets/mlam/calligrapher-mystic-card.webp.asset.json';
import rebel from '@/assets/mlam/brand-punk.webp';
import '@fontsource/caveat/400.css';
import '@/mlam.css';
import '@/gift.css';

// The bonus ticket, as an invitation the buyer shares with the person they’re giving it to.
// Draft words for Mystic to change.
const CLAIM = 'mailto:guide@midlife-mystic.com?subject=' + encodeURIComponent('Claiming my Market like a Mystic seat');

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

      <a className="gift-claim" href={CLAIM} onClick={() => track('gift_claim')}>Claim my seat</a>
      <p className="gift-note">Let the host know you’re in, and your seat will be saved, with everything you need before we start.</p>
    </article>

    <a className="gift-home" href={import.meta.env.BASE_URL} target="_blank" rel="noopener"><img src={rebel} alt="" width={1080} height={1350} />See what the program is about</a>
  </main>;
}
