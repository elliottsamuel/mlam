import { useEffect, useRef, useState, type FormEvent } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { ArrowUpRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { submitMlamSignup } from '@/lib/mlam-signup.functions';
import { liveEmailSchema } from '@/lib/live';
import { isTrackingOptedOut, track, visitSource } from '@/lib/track';
import { MLAM_WEEKS } from '@/lib/mlam';
import { TESTIMONIALS } from '@/lib/testimonials';
import rebelWide from '@/assets/mlam/brand-wide.webp';
import brandLine from '@/assets/mlam/brand-line.webp';
import rebelPhone from '@/assets/mlam/brand-phone.webp';
import cosmicWide from '@/assets/mlam/cosmic-wide.webp';
import step1 from '@/assets/mlam/step-1.jpg';
import step4 from '@/assets/mlam/step-4.jpg';
import sunStrip from '@/assets/mlam/sun-strip.webp';
import xmasStrip from '@/assets/mlam/xmas-strip.webp';
import step5 from '@/assets/mlam/step-5.jpg';
import mmPath from '@/assets/mlam/mm-path-wide.jpg';
import portrait from '@/assets/mystic-portrait.jpeg.asset.json';
import mysticCard from '@/assets/mlam/calligrapher-mystic-card.webp.asset.json';
import cosmicThumb from '@/assets/mlam/cosmic-thumb.webp';
import mmLake from '@/assets/mlam/mm-app-lake.webp';
import '@fontsource/caveat/400.css';
import '@/mlam.css';
import '@/join.css';
import '@/gift.css';

// Stripe Payment Links: group program $5,000; Circle of 5 $10,000 (the link stops selling after 5 purchases).
const CHECKOUT = { group: 'https://buy.stripe.com/eVq6oH8T79HO8BZ3IB7ok05', direct: 'https://buy.stripe.com/bJe00j6KZbPWbOb4MF7ok01' };
const START = 'January 11 to February 12, 2027';

// Founding cohort (January 2027): the group program at $1,000 instead of $5,000, and working directly with me at a founding price.
// Shown whenever no limited-time OFFER is on. For the next cohort, set FOUNDING_ON = false to show the regular prices again.
const FOUNDING_ON = true;
const FOUNDING = { href: 'https://buy.stripe.com/7sY9ATb1fg6c7xV6UN7ok0g', price: '$1,000', was: '$5,000', directHref: 'https://buy.stripe.com/14AaEXedr9HO3hF5QJ7ok0h', directPrice: '$2,500', directWas: '$10,000' };
const FOUNDER = FOUNDING_ON ? FOUNDING : null;

// Mystic Christmas Miracle: renewed through midnight Pacific on Tuesday, December 29, 2026 (the promo codes expire at 23:59 PT).
const OFFER_ENDS = 1798617540 * 1000;
function Countdown({ ends = OFFER_ENDS, label = 'Time left at this price', done = 'This offer has ended.' }: { ends?: number; label?: string; done?: string } = {}) {
  const OFFER_ENDS_ = ends;
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { setNow(Date.now()); const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const left = Math.max(0, OFFER_ENDS_ - (now ?? OFFER_ENDS_ - 1));
  const h = Math.floor(left / 3600000), m = Math.floor(left / 60000) % 60, sec = Math.floor(left / 1000) % 60, pad = (n: number) => String(n).padStart(2, '0');
  if (now !== null && left === 0) return <div className="join-timer join-timer-done" role="status">{done}</div>;
  return <div className="join-timer" role="timer" aria-label={now === null ? 'Ends tonight at midnight Pacific' : `${h} hours ${m} minutes left`}>
    <p className="join-timer-k">{label}</p>
    <div className="join-timer-d" aria-hidden="true">{now === null ? <span>Tonight</span> : <><span><b>{pad(h)}</b><small>hours</small></span><i>:</i><span><b>{pad(m)}</b><small>minutes</small></span><i>:</i><span><b>{pad(sec)}</b><small>seconds</small></span></>}</div>
  </div>;
}
// New Year’s Eve bonus: a free 1-on-1 for anyone who enrolls by midnight Pacific on December 31, 2026.
// Set BONUS_ON = false to take it off (for example once 5 people have joined today). It also hides itself after midnight.
const BONUS_ON = true;
const BONUS_ENDS = 1798790400 * 1000;
function NyeBonus() {
  const [over, setOver] = useState(false);
  useEffect(() => { const c = () => setOver(Date.now() >= BONUS_ENDS); c(); const t = setInterval(c, 1000); return () => clearInterval(t); }, []);
  if (!BONUS_ON || over) return null;
  return <div className="join-nye"><Countdown ends={BONUS_ENDS} label="Bonus ends at midnight" />
    <div className="join-founding-bonus"><strong>Sign up by midnight Pacific tonight</strong><span>And get a free private 1-on-1 session with me, to give you a head start on the program and get clear on how to talk about your work.</span></div></div>;
}
// A limited-time offer. OFFER_ON = false shows the regular prices ($5,000 group, $10,000 direct) and plain Stripe links with no promo
// code. To run an offer again (this one or a new one), edit the details below, set a new OFFER_ENDS, and set OFFER_ON = true.
const OFFER_ON = false;
type Offer = { href: string; price: string; was: string; directHref: string; directPrice: string; directWas: string; bonuses: { art: string; title: string; text: string; kind: string; link?: { href: string; label: string } }[] };
const MIRACLE: Offer = {
  href: 'https://buy.stripe.com/eVq6oH8T79HO8BZ3IB7ok05?prefilled_promo_code=CHRISTMASMIRACLE',
  price: '$2,500',
  was: '$5,000',
  directHref: 'https://buy.stripe.com/bJe00j6KZbPWbOb4MF7ok01?prefilled_promo_code=CIRCLEMIRACLE',
  directPrice: '$5,000',
  directWas: '$10,000',
  bonuses: [
    { kind: 'method', art: mmLake, title: 'The Mystic Method', text: 'A tool I’m currently working on for evolving your marketing or design strategy anytime you want, even after the program.' },
  ],
};
const OFFER: Offer | null = OFFER_ON ? MIRACLE : null;

// Draft explanations for Mystic to change.
const SHARE: { label: string; learn?: string; text: string }[] = [
  { label: 'On social media', learn: 'Learn how to use social media to grow your business by being yourself.', text: 'When your posts sound like you, followers turn into people who want to work with\u00a0you.' },
  { label: 'On your website', learn: 'Learn to make your website feel like talking to\u00a0you.', text: 'It’s where curious people decide whether to hire you or buy your\u00a0work.' },
  { label: 'Over email', learn: 'Learn to use email to deepen your connection with the people who follow you on social\u00a0media,', text: 'so when you have something to offer, they’re ready to say\u00a0yes.' },
  { label: 'In person', learn: 'Learn to talk about what you do with clarity and confidence, in a way that feels true to\u00a0you,', text: 'so the people you meet leave wanting more of what you\u00a0do.' },
  { label: 'You decide', text: 'Pitches, stages, podcasts, collaborations: your work becomes an extension of you, and talking about it becomes an extension of who you are and how you show up in the world.' },
];

const DECIDE = ['Podcasts', 'Speaking on stage', 'Video and YouTube', 'Pitches and proposals', 'Sales conversations', 'Networking events', 'Collaborations', 'A book', 'Workshops I teach', 'Press and interviews'];
function DecideVote() {
  const [on, setOn] = useState<string[]>([]), [other, setOther] = useState(''), [sent, setSent] = useState(false);
  const flip = (o: string) => setOn(cur => cur.includes(o) ? cur.filter(x => x !== o) : [...cur, o]);
  if (sent) return <div className="join-dv-done"><p><Check size={18} aria-hidden="true" />Thank you. Your vote helps shape what we cover.</p><button type="button" onClick={() => { setOn([]); setOther(''); setSent(false); }}>Add another</button></div>;
  return <div className="join-dv"><p>Where else do you want your work to be seen? Choose any, and vote.</p>
    <div className="join-dv-opts">{DECIDE.map(o => <button key={o} type="button" aria-pressed={on.includes(o)} onClick={() => flip(o)}>{o}</button>)}</div>
    <input className="join-dv-other" type="text" value={other} onChange={e => setOther(e.target.value)} placeholder="Something else…" aria-label="Something else" autoComplete="off" />
    <button type="button" className="join-dv-go" disabled={!on.length && !other.trim()} onClick={() => { track('enroll_you_decide_vote', { choices: on.join(', '), other: other.trim().slice(0, 200) }); setSent(true); }}>Submit my vote</button>
  </div>;
}

const GROUP_INCLUDES = [
  'Live interactive workshops with me, with times offered for different time zones.',
  'A private group chat, and direct access to email me throughout the 5 weeks.',
  // 'A live panel, handpicked by me, to react to your Mystic Message during the program.', (off for now, Mystic, 31 December 2026)
  'A community of peers going through the journey with you, and a safe space to ask for help along the way.',
];
const DIRECT_INCLUDES = [
  'Everything in the group program.',
  '5 weeks working privately with me to improve your marketing across the touchpoints that matter most to you, and that will do the most for what you want to accomplish.',
  'A place in the Circle of 5: a high-level mastermind with the other members, just the 5 of you.',
];

export const enrollHead = () => ({
    meta: [
      { title: 'Market like a Mystic · Starts January 11' },
      { name: 'description', content: 'Start 2027 with a message that brings the right people to you. Market like a Mystic starts January 11, 2027. Enrollment is limited.' },
      { property: 'og:title', content: 'Market Like a Mystic · 5 weeks with Mystic, starts Jan 11' },
      { property: 'og:description', content: 'Start 2027 with a message that brings the right people to you. Enrollment is limited.' },
      { property: 'og:image', content: 'https://marketlikeamystic.com/mlam-preview-5.jpg' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { name: 'twitter:image', content: 'https://marketlikeamystic.com/mlam-preview-5.jpg' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: 'https://marketlikeamystic.com/' }],
  });

// The enroll page is also the homepage (/). /enroll keeps working for links already shared.
export const Route = createFileRoute('/enroll')({ head: enrollHead, component: JoinPage });

function Checkout({ href, children }: { href: string; children: string }) {
  if (!href) return <Button asChild className="mlam-cta join-cta"><a href="#join-notify">{children}<ArrowUpRight size={18} /></a></Button>;
  return <Button asChild className="mlam-cta join-cta"><a href={href} target="_blank" rel="noopener noreferrer" onClick={() => track('checkout_click', { plan: href.includes('bJe00j') ? 'direct' : 'group' })}>{children}<ArrowUpRight size={18} /></a></Button>;
}

// A bar fixed to the bottom of the screen with the price and the way in. It appears once the headline has scrolled away,
// and steps aside while either price card is on screen, so it never doubles up with them.
function EnrollBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const check = () => {
      const hero = document.querySelector('.join-hero'); const vh = window.innerHeight;
      const past = hero ? hero.getBoundingClientRect().bottom < vh * 0.4 : window.scrollY > 600;
      const onCard = Array.from(document.querySelectorAll('.join-offer, .join-direct')).some(el => { const r = el.getBoundingClientRect(); return r.top < vh * 0.85 && r.bottom > vh * 0.15; });
      const nearEnd = window.innerHeight + window.scrollY > document.documentElement.scrollHeight - vh * 0.6;
      setShow(past && !onCard && !nearEnd);
    };
    check(); window.addEventListener('scroll', check, { passive: true }); window.addEventListener('resize', check);
    return () => { window.removeEventListener('scroll', check); window.removeEventListener('resize', check); };
  }, []);
  const href = OFFER ? OFFER.href : FOUNDER ? FOUNDER.href : CHECKOUT.group;
  return <div className="join-bar" data-show={show || undefined} aria-hidden={!show || undefined}>
    <p className="join-bar-price">{OFFER ? <><s>{OFFER.was}</s> {OFFER.price}</> : FOUNDER ? <><s>{FOUNDER.was}</s> {FOUNDER.price}</> : '$5,000'}<small>{FOUNDER && !OFFER ? 'Founding price · until January 11' : START}</small></p>
    <a className="join-bar-cta" href={href} target="_blank" rel="noopener noreferrer" tabIndex={show ? 0 : -1} onClick={() => track('checkout_click', { plan: 'group', from: 'bar' })}>Enroll<ArrowUpRight size={18} aria-hidden="true" /></a>
  </div>;
}

// Once the poster banner has scrolled away, a thin bar slides down from the top with the name on one line.
function TopBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const check = () => { const b = document.querySelector('.join-banner'); setShow(b ? b.getBoundingClientRect().bottom < 0 : window.scrollY > 300); };
    check(); window.addEventListener('scroll', check, { passive: true }); window.addEventListener('resize', check);
    return () => { window.removeEventListener('scroll', check); window.removeEventListener('resize', check); };
  }, []);
  return <div className="join-top" data-show={show || undefined} aria-hidden={!show || undefined}>
    <button type="button" tabIndex={show ? 0 : -1} aria-label="Back to the top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}><img src={brandLine} alt="Market like a Mystic" width={2057} height={288} /></button>
  </div>;
}

export function JoinPage() {
  // Hidden feature: tapping a channel swaps the closing line for a note on that channel; tapping it again brings the line back.
  const [share, setShare] = useState<number | null>(null);
  const tapShare = (i: number) => setShare(cur => { const on = cur !== i; if (on) track('enroll_channel_tapped', { channel: SHARE[i]?.label ?? '' }); return on ? i : null; });
  // The cutouts (sun beside the price, butterfly beside “Work directly with me”) drift slower than the page.
  // Each one’s --p runs from 1 (low in the window) to -1 (high), measured from where it sits, not from its tall section.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const arts = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
    let frame = 0;
    const update = () => {
      frame = 0;
      const h = window.innerHeight;
      for (const el of arts) {
        const parent = el.parentElement; if (!parent) continue;
        const y = parent.getBoundingClientRect().top + el.offsetTop + el.offsetHeight / 2;
        el.style.setProperty('--p', Math.max(-1, Math.min(1, (y - h / 2) / (h / 2))).toFixed(4));
      }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, []);
  return <main className="mlam-page join-page">
    <TopBar />
    <section className="join-hero">
      <a className="join-banner" href={import.meta.env.BASE_URL} aria-label="Market like a Mystic home"><picture><source media="(max-width: 1000px)" srcSet={rebelPhone} width={1500} height={900} /><img src={rebelWide} alt="Market like a Mystic, hand-lettered in ink on a sketchbook page" width={2400} height={880} /></picture></a>
      <p className="join-date-badge">5 weeks · Starts January 11</p>
      <h1>Make 2027 a year of success on your own terms.<span className="mlam-signature mlam-sig-hero">Spent with people<br />you love working with.</span></h1>
      <p className="join-lead">Learn to talk about your work in a way that draws the right people to you and makes them want to work with you.</p>
      <p className="join-lead join-for">For people who are talented, good at what they do, and have been doing it for a while: <b>working hard, but not yet seeing the success they want.</b></p>
      <div className="join-sc" role="group" aria-labelledby="join-sc-title">
        <p className="join-sc-k">After our 5 weeks together</p>
        <p className="join-sc-h" id="join-sc-title">You’ll know exactly how to promote your work, wherever you show&nbsp;up.</p>
        <ul className="join-sc-list">{SHARE.map((item, i) => <li key={item.label} className={share === i ? 'on' : undefined}>
          <button type="button" aria-expanded={share === i} aria-controls={`join-sc-${i}`} onClick={() => tapShare(i)}><span className="join-sc-n">{String(i + 1).padStart(2, '0')}</span><span className="join-sc-l">{item.label}</span><span className="join-sc-x" aria-hidden="true" /></button>
          <div className="join-sc-p" id={`join-sc-${i}`} role="region"><div>{i === SHARE.length - 1 ? <DecideVote /> : <p>{item.learn && <strong className="join-sc-learn">{item.learn}</strong>}{item.learn && ' '}{item.text}</p>}</div></div>
        </li>)}</ul>
        <p className="join-sc-f">You’ll leave the program with <b>5 pieces of effective marketing</b> you’ve created, and the know-how to keep making more.</p>
      </div>
    </section>

    <section className="join-proof" aria-labelledby="join-proof-title">
      <img className="join-proof-art" src={step1} alt="" width={303} height={1024} />
      <p className="mlam-kicker">Where it comes from</p>
      <h2 id="join-proof-title">Everything you’ll learn comes from 25 years of doing this work at the highest level.</h2>
      <ul className="join-stats">
        <li><strong>25 years</strong><span>creating for the world’s<br />biggest brands</span></li>
        <li><strong>$1 billion</strong><span>acquisition of an early-stage startup I helped build</span></li>
        <li><strong>100+</strong><span>patents as a named inventor</span></li>
      </ul>
      <div className="join-person"><img src={portrait.url} alt="Mystic smiling outdoors" width={443} height={614} loading="lazy" /><p>I’ve led creative work at the world’s biggest companies, designed at Tesla and taught at Stanford. The 5-step process at the heart of this program is how I’ve done that work, made simple enough to use on your own business.<span className="join-sign">–Mystic</span></p></div>
    </section>

    <section className="join-steps" aria-labelledby="join-steps-title">
      <p className="mlam-kicker">The 5 weeks</p>
      <h2 id="join-steps-title">One step a week.</h2>
      <p className="join-steps-lead">Each week, you’ll create real marketing, not just learn about it, as we work our way through the 5 topics below.</p>
      <p className="join-steps-make">You’ll leave the program with <b>5 pieces of marketing</b> ready to help you grow your business.</p>
      <ol className="join-steps-list">{MLAM_WEEKS.map(week => <li key={week.number}><span className="join-steps-n">{week.number}</span><span><b>{week.step}</b>{week.headline}</span></li>)}</ol>
      <a className="join-steps-link" href="/curriculum/#mlam-agenda" onClick={() => track('enroll_full_curriculum')}>See the full curriculum<ArrowUpRight size={16} aria-hidden="true" /></a>
    </section>

    <section className="mlam-section mlam-testimonials join-quotes"><h2>What others have said</h2><ul className="mlam-quotes">{TESTIMONIALS.map(item => <li key={item.name}><img className="mlam-quote-photo" src={item.photo.url} alt={item.alt} width={176} height={176} loading="lazy" /><blockquote>{item.quote.split(/\n\n/).map((paragraph, i) => <p key={i}>{paragraph}</p>)}</blockquote><div className="mlam-quote-person"><p>{item.name}<small>{item.role}</small></p></div></li>)}</ul></section>

    {OFFER && <div className="join-strip"><img src={OFFER ? xmasStrip : sunStrip} alt="" width={OFFER ? 1440 : 1400} height={OFFER ? 576 : 420} loading="lazy" />{OFFER && <p className="join-strip-t"><span>Market Like a Mystic</span><b>Christmas Miracle</b><em>Ends tonight at midnight Pacific</em></p>}</div>}

    <section className="join-offer" aria-labelledby="join-group-title">
      <div className="join-card">
        <p className="join-card-label" id="join-group-title">Market like a Mystic</p>
        {OFFER ? <>
          
          <p className="join-price"><s className="join-was">{OFFER.was}</s> {OFFER.price}</p>
          <p className="join-price-note">50% off · 5 weeks · {START}</p>
          <div className="join-xmas"><Countdown /><strong>Enroll before the clock runs out to get 50% off and the bonus below</strong><ul>{OFFER.bonuses.map(b => <li key={b.title} className={`join-bonus join-bonus-${b.kind}`}><span className="join-bonus-art"><img src={b.art} alt="" loading="lazy" /></span><span className="join-bonus-text"><b>{b.title}</b><span>{b.text}</span>{b.link && <a className="join-bonus-link" href={b.link.href} target="_blank" rel="noopener" onClick={() => track('enroll_view_invitation')}>{b.link.label}</a>}</span></li>)}</ul></div>
          <div className="join-cosmic"><img src={cosmicWide} alt="Cosmic Creativity" loading="lazy" width={1000} height={620} /><p className="join-cosmic-tag">For the next 5 people only</p><p className="join-cosmic-title">A seat in Cosmic Creativity</p><p>My 5-week experience design workshop, starting March 22, 2027.</p><p className="join-cosmic-value">I’ll be selling this program for $25,000.</p></div>
        </> : <>
          {FOUNDER ? <>
            <p className="join-xmas-tag join-founding-tag">Founding cohort</p>
            <p className="join-price"><s className="join-was">{FOUNDER.was}</s> {FOUNDER.price}</p>
            <p className="join-price-note">5 weeks · {START}</p>
            <p className="join-founding">This is the price for the founding cohort only. After January 11, it goes up to {FOUNDER.was}.</p>
            <NyeBonus />
          </> : <>
            <p className="join-price">$5,000</p>
            <p className="join-price-note">5 weeks · {START}</p>
          </>}
        </>}
        <div className="join-limited"><strong>Enrollment is limited</strong><span>I’m keeping the group small on purpose. My goal is for everyone who joins to get far more out of these 5 weeks than they put in.</span></div>
        <ul className="join-list">{GROUP_INCLUDES.map(item => <li key={item}><Check size={20} aria-hidden="true" /><span>{item}</span></li>)}</ul>
        <Checkout href={OFFER ? OFFER.href : FOUNDER ? FOUNDER.href : CHECKOUT.group}>Enroll in the group program</Checkout>
        <p className="mlam-consent">Secure checkout with Stripe.</p>
      </div>
    </section>


    <section className="join-direct" aria-labelledby="join-direct-title">
      <img className="join-direct-art" data-parallax src={step5} alt="" width={303} height={1024} />
      <p className="mlam-kicker">For those who want more</p>
      <h2 id="join-direct-title">Work directly with me.<span className="mlam-signature">Only 5 spots.</span></h2>
      <p>For 5 weeks, I’ll work with you privately on the marketing in your business, alongside the group program and four other members.</p>
      <ul className="join-list join-direct-list">{DIRECT_INCLUDES.map(item => <li key={item}><Check size={20} aria-hidden="true" /><span>{item}</span></li>)}</ul>
      {OFFER && <div className="join-direct-xmas"><p className="join-xmas-tag">Mystic Christmas Miracle</p><p className="join-xmas-when">Only until midnight tonight, Pacific</p>
        <p className="join-direct-bonus">Plus everything above: a seat in Cosmic Creativity and the Mystic Method.</p></div>}
      <div className="join-direct-row"><p className="join-price">{OFFER ? <><s className="join-was">{OFFER.directWas}</s> {OFFER.directPrice}</> : FOUNDER ? <><s className="join-was">{FOUNDER.directWas}</s> {FOUNDER.directPrice}</> : '$10,000'}</p><Checkout href={OFFER ? OFFER.directHref : FOUNDER ? FOUNDER.directHref : CHECKOUT.direct}>Claim one of 5 spots</Checkout></div>
      {FOUNDER && !OFFER && <p className="join-direct-until">Founding price, only until January 11. After that, it goes up to {FOUNDER.directWas}.</p>}
      <p className="mlam-consent">Secure checkout with Stripe.</p>
    </section>

    {!OFFER && <JoinNotify />}
    <EnrollBar />

    <footer className="mlam-footer join-footer"><a href={import.meta.env.BASE_URL}>Market like a Mystic</a><a className="mlam-footer-method" href="https://mysticmethod.com" target="_blank" rel="noopener noreferrer">The Mystic Method</a><span>{START}</span></footer>
  </main>;
}

function JoinNotify() {
  const send = useServerFn(submitMlamSignup);
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'saving' | 'sent' | 'no-email'>('idle');
  const [error, setError] = useState('');
  const engaged = useRef(false);
  const engage = () => { if (engaged.current || isTrackingOptedOut()) return; engaged.current = true; window.__lovableEvents?.track?.('project.mlam_form_engaged', { form_id: 'mlam-enroll-page' }); };
  const submit = async (event: FormEvent) => {
    event.preventDefault(); if (state === 'saving') return;
    const parsed = liveEmailSchema.safeParse(email);
    if (!parsed.success) { setError('Please enter a valid email address.'); return; }
    setState('saving'); setError('');
    try {
      const result = await send({ data: { email: parsed.data, firstName: firstName.trim() || undefined, formId: 'mlam-enroll-page', source: visitSource() ?? 'mlam-enroll' } });
      setState(result.sent ? 'sent' : 'no-email');
      if (!isTrackingOptedOut()) window.__lovableEvents?.track?.('project.mlam_call_signup', { form_id: 'mlam-enroll-page', returning: result.returning });
    } catch { setState('idle'); setError('We couldn’t save your email. Please try again.'); }
  };
  return <section className="mlam-call join-notify" id="join-notify" aria-labelledby={state === 'sent' || state === 'no-email' ? undefined : 'join-notify-title'} aria-label={state === 'sent' || state === 'no-email' ? 'Signed up' : undefined}><div className="mlam-call-inner">
    {state !== 'sent' && state !== 'no-email' && <h2 id="join-notify-title">Not ready to decide?</h2>}
    {state === 'sent' || state === 'no-email'
      ? <div className="join-after" role="status">
          {/* once they’ve left their email: a short confirmation, then a taste of The Mystic Method */}
          <p className="join-after-note"><Check size={18} />{state === 'sent' ? 'You’re in. Check your inbox for your free mini course.' : 'Your email is saved, but your confirmation couldn’t be sent.'}</p>
          <a className="join-mm" href="https://mysticmethod.com" target="_blank" rel="noopener" onClick={() => { if (!isTrackingOptedOut()) window.__lovableEvents?.track?.('project.mlam_enroll_mystic_method_click', {}); }}>
            <span className="join-mm-art" style={{ backgroundImage: `url(${mmPath})` }} aria-hidden="true" />
            <span className="join-mm-body">
              <span className="join-mm-kick">5-day mini course · $5 pre-order</span>
              <span className="join-mm-title">Want a taste first? Try <em>The Mystic Method.</em></span>
              <span className="join-mm-line">The same 5-step process, one short lesson a day, applied to your own work.</span>
              <span className="join-mm-cta">See the course<ArrowUpRight size={18} /></span>
            </span>
          </a>
        </div>
      : <>
        <p>Leave your email and I’ll send you my free 5-day mini course, <i>Align with Your Desire</i>.</p>
        <form className="mlam-form" onSubmit={submit} noValidate onFocus={engage}>
          <label htmlFor="join-name">Your first name <span className="mlam-optional">(optional)</span></label><input id="join-name" className="mlam-name-input" type="text" autoComplete="given-name" autoCapitalize="words" maxLength={60} placeholder="First name" value={firstName} onChange={e => setFirstName(e.target.value)} disabled={state === 'saving'} /><label htmlFor="join-email">Your email address</label>
          <div className="mlam-form-row"><input id="join-email" type="email" autoComplete="email" required maxLength={255} placeholder="you@example.com" value={email} onChange={e => { setEmail(e.target.value); setError(''); }} disabled={state === 'saving'} aria-invalid={Boolean(error)} /><Button className="mlam-cta" type="submit" disabled={state === 'saving'}>{state === 'saving' ? 'Saving…' : 'Count me in'}<ArrowUpRight size={18} /></Button></div>
          {error && <p role="alert">{error}</p>}
          <p className="mlam-consent">Get the info call invite, my free 5-day mini course, and updates from Mystic. Unsubscribe anytime.</p>
        </form>
      </>}
  </div></section>;
}
