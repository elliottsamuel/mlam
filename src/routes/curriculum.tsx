import { Fragment } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FormEvent, type MouseEvent as ReactMouseEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check, Info, Shuffle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { MlamTrack } from '@/components/mlam-track';
import { MlamTeam } from '@/components/mlam-team';
import { MlamIntro } from '@/components/mlam-intro';
import { useBrandPick } from '@/components/mlam-brand-vote';
import { MlamIcons } from '@/components/mlam-icons';
import { mlamIconsJourney, MLAM_ICONS_START, MLAM_ICONS_SPAN, MLAM_ICONS_COUNT } from '@/lib/mlam-icons';
import { MlamScenicVideo } from '@/components/mlam-scenic-video';
import lakeMotion from '@/assets/mlam/lake-continuous.mp4.asset.json';
import riverMotion from '@/assets/mlam/river-continuous.mp4.asset.json';
import lakePoster from '@/assets/mlam/lake-fresh-poster.jpg.asset.json';
import riverPoster from '@/assets/mlam/river-fresh-poster.jpg.asset.json';
import thanksgivingArt from '@/assets/mlam/thanksgiving-cosmic.jpg';
import panel1 from '@/assets/mlam/panel-1.jpg';
import panel2 from '@/assets/mlam/panel-2.jpg';
import panel3 from '@/assets/mlam/panel-3.jpg';
import panel4 from '@/assets/mlam/panel-4.jpg';
import panel5 from '@/assets/mlam/panel-5.jpg';
import { MLAM_HEADLINE } from '@/lib/mlam-lyrics';
import { MLAM_PALETTE } from '@/lib/mlam-palette';
import { randomDocumentDesign } from '@/lib/mlam-random-design';
import { MLAM_WEEKS, mlamOpening, mlamLogoFade, mlamFourthShade, mlamCardJourney, mlamWeeksTimeline, mlamAudienceJourney, mlamHighlights } from '@/lib/mlam';
import { submitMlamSignup } from '@/lib/mlam-signup.functions';
import { liveEmailSchema } from '@/lib/live';
import { isTrackingOptedOut, track, visitSource } from '@/lib/track';
import { TESTIMONIALS } from '@/lib/testimonials';
import portrait from '@/assets/mystic-portrait.jpeg.asset.json';
import heart from '@/assets/mlam/heart-world.jpg';
import step1 from '@/assets/mlam/step-1.jpg';
import step2 from '@/assets/mlam/step-2.jpg';
import step3 from '@/assets/mlam/step-3.jpg';
import step4 from '@/assets/mlam/step-4.jpg';
import step5 from '@/assets/mlam/step-5.jpg';
import glam from '@/assets/mlam/market-like-a-mystic.jpg';
import glamAtmosphere from '@/assets/mlam/neon-atmosphere.jpg';
import studioPalette from '@/assets/mlam/studio-palette.png';
import studioType from '@/assets/mlam/studio-type.png';
import mysticCard from '@/assets/mlam/calligrapher-mystic-card.webp.asset.json';
import '@fontsource/caveat/400.css';
import '@fontsource/nothing-you-could-do/400.css';
import '@/mlam.css';
import '@/mlam-icons.css';

export const Route = createFileRoute('/curriculum')({ head: () => ({ meta: [
  { title: 'Market like a Mystic' },
  { name: 'description', content: 'Market like a Mystic' },
  { property: 'og:title', content: 'Market like a Mystic' },
  { property: 'og:description', content: 'Market like a Mystic' },
  { property: 'og:image', content: 'https://marketlikeamystic.com/mlam-preview.jpg' },
  { name: 'twitter:image', content: 'https://marketlikeamystic.com/mlam-preview.jpg' },
  { name: 'twitter:title', content: 'Market like a Mystic' },
  { name: 'twitter:description', content: 'Market like a Mystic' },
  { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
], links: [...[mysticCard.url, heart, glam, glamAtmosphere, step1, step2, step3, step4, step5, portrait.url, panel1, panel2, panel3, panel4, panel5, ...TESTIMONIALS.map(item => item.photo.url)].map(href => ({ rel: 'preload', as: 'image', href })), ...[lakeMotion.url, riverMotion.url].map(href => ({ rel: 'preload', as: 'fetch', crossOrigin: 'anonymous' as const, href }))] }), component: MlamPage });

const STEP_ART = [step1, step2, step3, step4, step5];
const STEP_ALT = ['A celestial eye and compass', 'A crescent moon over a star-filled doorway', 'A blooming heart-shaped flower', 'Hands holding a radiant sun', 'A butterfly above rippling water'];

const FONTS = [{ name: 'Helvetica', value: 'Helvetica, Arial, sans-serif' }, { name: 'Georgia', value: 'Georgia, serif' }, { name: 'Courier', value: '"Courier New", monospace' }, { name: 'Impact', value: 'Impact, "Arial Narrow", sans-serif' }, { name: 'Caveat', value: 'Caveat, cursive' }];
const COLORS = MLAM_PALETTE;

// Temporary Thanksgiving call-out; set to false to restore the regular call message.
const SHOW_THANKSGIVING_CALL = false;

function MlamCall({ formId, onMethod, panel = false }: { formId: 'mlam-enroll' | 'mlam-after-testimonials'; onMethod: () => void; panel?: boolean }) {
  const send = useServerFn(submitMlamSignup);
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'saving' | 'sent' | 'no-email'>('idle');
  const [error, setError] = useState('');
  const engaged = useRef(false);
  const engage = () => { if (engaged.current || isTrackingOptedOut()) return; engaged.current = true; window.__lovableEvents?.track?.('project.mlam_form_engaged', { form_id: formId }); };
  const submit = async (event: FormEvent) => {
    event.preventDefault(); if (state === 'saving') return;
    const parsed = liveEmailSchema.safeParse(email);
    if (!parsed.success) { setError('Please enter a valid email address.'); return; }
    setState('saving'); setError('');
    try {
      const result = await send({ data: { email: parsed.data, firstName: firstName.trim() || undefined, formId, source: panel ? 'mlam-panel' : visitSource() ?? 'mlam' } });
      setState(result.sent ? 'sent' : 'no-email');
      if (!isTrackingOptedOut()) window.__lovableEvents?.track?.('project.mlam_call_signup', { form_id: formId, returning: result.returning });
    } catch { setState('idle'); setError('We couldn’t save your email. Please try again.'); }
  };
  return <section className="mlam-section mlam-call" aria-labelledby={`${panel ? 'panel' : formId}-title`} data-section={formId}><div className="mlam-call-inner">
    <h2 id={`${panel ? 'panel' : formId}-title`}>{panel ? 'Stay in the loop.' : 'Get the first lesson free.'}</h2>
    {!panel && state !== 'sent' && state !== 'no-email' && <p>Enter your email, and I’ll share the first lesson of this program with you for free, so you can get a taste of the material.</p>}
    {!panel && SHOW_THANKSGIVING_CALL && <figure className="mlam-thanks"><img src={thanksgivingArt} alt="A Thanksgiving feast floating among the stars while a smiling UFO beams up a pumpkin" width={1280} height={720} loading="lazy" /><figcaption><strong>Thanksgiving Day</strong><span>Stories of gratitude and midlife reinvention. No sales pitch.</span><span className="mlam-thanks-invite">Sign up below to get the invite.</span></figcaption></figure>}
    
    {state === 'sent' || state === 'no-email' ? <div className="mlam-feedback" role="status"><p><Check size={20} />You’re in the loop.</p><p>{state === 'sent' ? panel ? 'Check your inbox for your confirmation and guided meditation.' : 'Check your inbox. Your free lesson is on its way.' : 'Your signup is saved, but your confirmation email couldn’t be sent.'}</p>{state === 'no-email' && <Button variant="link" className="mlam-inline" onClick={() => { setState('idle'); }}>Try again</Button>}</div> : <form className="mlam-form" onSubmit={submit} noValidate onFocus={engage}>
      <label htmlFor={`${panel ? 'panel' : formId}-name`}>Your first name <span className="mlam-optional">(optional)</span></label><input id={`${panel ? 'panel' : formId}-name`} className="mlam-name-input" type="text" autoComplete="given-name" autoCapitalize="words" maxLength={60} placeholder="First name" value={firstName} onChange={e => setFirstName(e.target.value)} disabled={state === 'saving'} /><label htmlFor={`${panel ? 'panel' : formId}-email`}>Your email address</label><div className="mlam-form-row"><input id={`${panel ? 'panel' : formId}-email`} type="email" autoComplete="email" required maxLength={255} placeholder="you@example.com" value={email} onChange={e => { setEmail(e.target.value); setError(''); }} disabled={state === 'saving'} aria-invalid={Boolean(error)} /><Button className="mlam-cta" type="submit" disabled={state === 'saving'}>{state === 'saving' ? 'Saving…' : panel ? 'Notify me' : 'Send me the free lesson'}<ArrowUpRight size={18} /></Button></div>
      {error && <p role="alert">{error}</p>}<p className="mlam-consent">{panel ? 'Sign up for panel announcements and updates from Mystic, plus a free guided meditation.' : 'Get the free sample lesson and updates from Mystic.'} Unsubscribe anytime.</p>
    </form>}
  </div></section>;
}

// Where the free-lesson signup used to be: a call to sign up, leading to the enrollment page (which also keeps an email signup for people not ready yet).
// Fixed header: brand on the left, Enroll on the right; tapping the bar goes to the enroll page.
// Once the song is playing and the big player has scrolled away, the mini player (MlamTrack) takes over the left side.
// The bar slides away at the first "Ready to find your Mystic Message?" box, unless the song is playing.
function MlamBar() {
  const [pastJoin, setPastJoin] = useState(false);
  const [player, setPlayer] = useState<{ show: boolean; playing: boolean }>({ show: false, playing: false });
  useEffect(() => {
    const initial = (window as unknown as { __mlamPlayer?: { show: boolean; playing: boolean } }).__mlamPlayer;
    if (initial) setPlayer(initial);
    const onPlayer = (event: Event) => setPlayer((event as CustomEvent<{ show: boolean; playing: boolean }>).detail);
    window.addEventListener('mlam-player', onPlayer);
    const target = document.querySelector('[data-section="mlam-join-1"]');
    let frame = 0;
    const update = () => { frame = 0; if (target) setPastJoin(target.getBoundingClientRect().top < window.innerHeight * .8); };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('mlam-player', onPlayer); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, []);
  const hidden = pastJoin && !(player.show && player.playing);
  const href = `${import.meta.env.BASE_URL}`;
  const track = (from: string) => { if (!isTrackingOptedOut()) window.__lovableEvents?.track?.('project.mlam_enroll_click', { from }); };
  return <header className="mlam-bar" data-hidden={hidden || undefined} data-player={player.show || undefined} aria-hidden={hidden || undefined} inert={hidden} onClick={event => { if (!(event.target as Element).closest('a,button,input')) { track('header-bar'); window.location.href = href; } }}>
    <div className="mlam-bar-left">
      <a className="mlam-bar-brand" href={href} tabIndex={player.show ? -1 : undefined} aria-hidden={player.show || undefined} onClick={() => track('header-brand')}><span className="mlam-bar-name">Market like a Mystic</span><span className="mlam-bar-from">from Midlife Mystic</span></a>
      <div className="mlam-bar-player" />
    </div>
    <a className="mlam-bar-cta" href={href} onClick={() => track('header-enroll')}>Enroll</a>
  </header>;
}

function MlamJoin({ id }: { id: string }) {
  return <section className="mlam-section mlam-call mlam-join" aria-labelledby={`${id}-title`} data-section={id}><div className="mlam-call-inner">
    <h2 id={`${id}-title`}>Ready to find your <em>Mystic Message?</em></h2>
    <p>5 weeks, starting January 11, 2027. Enrollment is limited, so everyone who joins gets the most out of it.</p>
    <Button asChild className="mlam-cta mlam-join-cta"><a href={`${import.meta.env.BASE_URL}`} onClick={() => { if (!isTrackingOptedOut()) window.__lovableEvents?.track?.('project.mlam_enroll_click', { from: id }); }}>Enroll<ArrowUpRight size={18} /></a></Button>
  </div></section>;
}

/** Fade the page to its own background, jump to the top while hidden, then fade back in (no visible scroll jump). */
function veilToTop() {
  if (typeof window === 'undefined') return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }); return; }
  const bg = getComputedStyle(document.body).backgroundColor;
  const veil = document.createElement('div');
  veil.style.cssText = `position:fixed;inset:0;z-index:9999;pointer-events:none;background:${bg && bg !== 'rgba(0, 0, 0, 0)' ? bg : '#fff'};opacity:0;transition:opacity 260ms ease`;
  document.body.appendChild(veil);
  requestAnimationFrame(() => { veil.style.opacity = '1'; });
  window.setTimeout(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    requestAnimationFrame(() => requestAnimationFrame(() => {
      veil.style.transition = 'opacity 420ms ease'; veil.style.opacity = '0';
      window.setTimeout(() => veil.remove(), 460);
    }));
  }, 280);
}
const METHOD_STEPS = [['Clarify','Clarify your destination'],['Visualize','Visualize the path'],['Feel','Feel the transformation'],['Follow','Follow your strategy'],['Be','Be yourself']] as const;
const LIVE_LINE = 'The session is led by a licensed clinical hypnotherapist in a live virtual group, and you’ll receive a take-home recording that’s yours for life.';
// Hypnotherapy sessions are off for the 5-week founding cohort (Mystic, 31 December 2026). Set to true to bring them back.
const HYPNO_ON = false;
// The live panel in Week 5 is off for now (Mystic, 31 December 2026). Set to true to bring it back.
const PANEL_ON = false;
const HYPNO_COPY = {
  lake: ['Our belief in our own value is one of the deciding factors in how much money we make.', 'Part of the journey toward greater success involves looking at our limiting beliefs, and some of the most common ones relate to our relationship with money. In Week 2, you’ll have the opportunity to release any limitations you may be holding onto about the money you’re able to generate with your work.', LIVE_LINE],
  river: ['Sometimes the next level of attention, success, or even money is already trying to flow toward us. The question is whether we allow ourselves to receive it.', 'In Week 3, you’ll explore what may be holding you back from letting it in, and practice opening yourself to the abundance that wants to find you.', LIVE_LINE],
} as const;

function brandPhrase() {
  return <span className="mlam-brand-phrase">{['Market','like','a','Mystic'].map((word,i)=><Fragment key={word}>{i > 0 && ' '}<span data-brand-word={word.toLowerCase()}>{word}</span></Fragment>)}</span>;
}

function MlamPage() {
  const stage = useRef<HTMLDivElement>(null), opening = useRef<HTMLElement>(null), page = useRef<HTMLElement>(null), pin = useRef<HTMLDivElement>(null), audience = useRef<HTMLDivElement>(null);
  const pick = useBrandPick();
  const [font, setFont] = useState(FONTS[1]?.value ?? 'Arial'); const [size, setSize] = useState(80);
  const [fontMenuOpen, setFontMenuOpen] = useState(false);
  const fontTag = useRef<HTMLSpanElement>(null);
  // Size the typeface segment to its name so the dock slides smoothly instead of jumping.
  useLayoutEffect(() => {
    const tag = fontTag.current, inner = tag?.firstElementChild as HTMLElement | null;
    if (!tag || !inner) return;
    let live = true;
    const fit = () => { if (live) tag.style.width = `${Math.ceil(inner.getBoundingClientRect().width)}px`; };
    fit(); void document.fonts.ready.then(fit);
    return () => { live = false; };
  }, [font]);
  const [textColor, setTextColor] = useState('var(--brand-yellow)'), [background, setBackground] = useState('var(--mlam-violet)');
  const [designStarted, setDesignStarted] = useState(false);
  const [slideshowActive, setSlideshowActive] = useState(false);
  // Touching the tool dock itself retires the design cue; the center shuffle alone does not.
  const [toolbarEngaged, setToolbarEngaged] = useState(false);
  const [modal, setModal] = useState<'experience' | 'method' | 'panel' | 'lake' | 'river'>('experience');
  const [modalOpen, setModalOpen] = useState(false);
  const sizeMotion = useRef(0);
  const fontMotion = useRef<Animation | null>(null);
  const fontTarget = useRef(font);
  const fontChange = useRef(0);
  const fontPending = useRef(false);
  const stopSizeMotion = () => { cancelAnimationFrame(sizeMotion.current); };
  // Quick true crossfade: a pinned copy of the old layout fades out while the new font fades in.
  const fontSnapshot = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => {
    window.dispatchEvent(new Event('mlam-relayout'));
    if (!fontPending.current) return;
    fontPending.current = false;
    const copy = page.current?.querySelector<HTMLElement>('.mlam-document-copy');
    fontMotion.current?.cancel();
    fontMotion.current = copy?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.4,0,.2,1)' }) ?? null;
    const name = fontTag.current?.firstElementChild as HTMLElement | null;
    name?.animate([{ opacity: 0, transform: 'translateY(3px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 260, easing: 'ease-out' });
  }, [font]);
  const changeFont = (next: string) => {
    if (next === fontTarget.current) return;
    fontTarget.current = next;
    fontChange.current++;
    fontMotion.current?.cancel(); fontSnapshot.current?.remove(); fontSnapshot.current = null;
    const copy = page.current?.querySelector<HTMLElement>('.mlam-document-copy');
    if (copy && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const snapshot = copy.cloneNode(true) as HTMLElement;
      snapshot.dataset['snapshot'] = '';
      snapshot.setAttribute('aria-hidden', 'true'); snapshot.removeAttribute('aria-label');
      const style = getComputedStyle(copy);
      for (const prop of ['font-family', 'font-size', 'line-height', 'color', 'letter-spacing', 'font-weight', 'font-style']) snapshot.style.setProperty(prop, style.getPropertyValue(prop));
      Object.assign(snapshot.style, { position: 'absolute', inset: 'auto', margin: '0', left: `${copy.offsetLeft}px`, top: `${copy.offsetTop}px`, width: `${copy.offsetWidth}px`, pointerEvents: 'none' });
      copy.parentElement?.append(snapshot); fontSnapshot.current = snapshot;
      const fade = snapshot.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
      fade.onfinish = () => { snapshot.remove(); if (fontSnapshot.current === snapshot) fontSnapshot.current = null; };
      fontPending.current = true;
    }
    setFont(next);
  };
  const shuffleDesign = () => {
    stopSizeMotion(); setDesignStarted(true);
    const next = randomDocumentDesign(FONTS.map(f => f.value));
    changeFont(next.font); setTextColor(next.textColor); setBackground(next.background);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setSize(next.size); return; }
    const start = performance.now(), previous = size;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 360);
      setSize(Math.round(previous + (next.size - previous) * (1 - (1 - progress) ** 3)));
      if (progress < 1) sizeMotion.current = requestAnimationFrame(tick);
    };
    sizeMotion.current = requestAnimationFrame(tick);
  };
  const shuffleFrom = (event: ReactMouseEvent<HTMLButtonElement>) => {
    event.currentTarget.querySelector('svg')?.animate([{ rotate: '0deg' }, { rotate: '200deg', scale: '1.12' }, { rotate: '360deg' }], { duration: 520, easing: 'cubic-bezier(.3,1.4,.5,1)' });
    shuffleDesign();
  };
  useEffect(() => () => { cancelAnimationFrame(sizeMotion.current); fontChange.current++; fontMotion.current?.cancel(); fontSnapshot.current?.remove(); }, []);
  const openModal = (kind: 'experience' | 'method' | 'panel' | 'lake' | 'river') => { setModal(kind); setModalOpen(true); };
  useEffect(() => {
    let frame = 0;
    let weekOverflows: number[] = [];
    let weekHeight = stage.current?.offsetHeight ?? window.innerHeight;
    let weekWidth = window.innerWidth;
    const measure = () => {
      // Headlines wrapping to 3+ lines get taller art; measured before week overflows.
      page.current?.querySelectorAll<HTMLElement>('.mlam-week-heading').forEach(head => {
        const h3 = head.querySelector('h3');
        if (!h3) return;
        const line = parseFloat(getComputedStyle(h3).lineHeight) || 1;
        head.toggleAttribute('data-tall', h3.getBoundingClientRect().height / line > 2.5);
      });
      const journey = page.current?.querySelector<HTMLElement>('.mlam-week-journey');
      // Browser-bar resizing must not move the scene or reset any reading journey.
      if (window.innerWidth !== weekWidth) {
        weekWidth = window.innerWidth;
        weekHeight = window.innerHeight;
      }
      page.current?.style.setProperty('--scene-vh', `${weekHeight}px`);
      const cards = journey?.querySelectorAll<HTMLElement>('.mlam-week');
      weekOverflows = Array.from(cards ?? []).map(card => Math.max(0, card.offsetHeight - weekHeight));
      const duration = weekOverflows.reduce((sum, overflow, index) => sum + overflow + weekHeight * (index === 0 ? 1.25 : 2.25), 0);
      journey?.style.setProperty('--week-vh', `${weekHeight}px`);
      journey?.style.setProperty('--journey-height', `${duration + weekHeight}px`);
    };
    const paint = () => {
      frame = 0;
      if (!opening.current || !stage.current) return;
      const scroll = -opening.current.getBoundingClientRect().top;
      const travel = scroll / Math.max(1, weekHeight);
      const icons = mlamIconsJourney(scroll, weekHeight);
      setSlideshowActive(icons.slideshowActive);
      const p = mlamOpening(icons.openingScroll, weekHeight);
      p.heartExit = Math.max(p.heartExit, icons.heartHidden);
      p.glam = Math.max(p.glam, icons.logo);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      stage.current.querySelectorAll<HTMLElement>('.mlam-icon-frame').forEach((el, i) => {
        const state = icons.frames[i];
        const active = reduced || (state?.opacity ?? 0) > .001;
        el.style.setProperty('--icon-opacity', String(state?.opacity ?? 0));
        el.style.setProperty('--icon-drift', String(state?.drift ?? 0));
        el.toggleAttribute('data-active', active);
        el.inert = !active;
        el.setAttribute('aria-hidden', String(!active));
      });
      Object.entries({ 'doc-exit': p.documentExit, 'doc-scroll': p.documentScroll, heart: p.heart, 'heart-copy': p.heartCopy, 'heart-exit': p.heartExit, glam: p.glam, drift: Math.sin(Math.max(0, travel - 1.4) * 2) * 1.8 }).forEach(([key,value]) => stage.current?.style.setProperty(`--${key}`, String(value)));
      if (pin.current) {
        const bounds = pin.current.getBoundingClientRect();
        const card = mlamCardJourney(-bounds.top, weekHeight);
        pin.current.style.setProperty('--card-offset', `${card.offset * weekHeight + card.drift}px`);
        pin.current.style.setProperty('--card-rotation', `${card.rotation}deg`);
        pin.current.style.setProperty('--card-scale', String(card.scale));
        pin.current.parentElement?.style.setProperty('--card-dark', String(card.dark));
        { const t = -bounds.top / Math.max(1, weekHeight), q = Math.max(0, Math.min(1, (t - 3.3) / .6)); pin.current.parentElement?.style.setProperty('--after-lift', `${.6 * (1 - q) ** 2 * weekHeight}px`); }
        pin.current.style.setProperty('--pin', String(Math.max(0, Math.min(1, -bounds.top / Math.max(1, bounds.height - weekHeight)))));
        const cardTop = Math.max(0, bounds.top) + card.offset * weekHeight;
        const fade = mlamLogoFade(cardTop, weekHeight);
        stage.current.style.setProperty('--glam-exit', String(fade));
        stage.current.toggleAttribute('data-glam-visible', p.glam > 0 && fade < 1);
      }
      if (audience.current) {
        const a = mlamAudienceJourney(weekHeight - audience.current.getBoundingClientRect().top, weekHeight);
        const el = audience.current;
        el.parentElement?.style.setProperty('--a-bg', String(a.enter * (1 - a.exit)));
        Object.entries({ enter: a.enter, impact: a.impact, recede: a.recede, promise: a.promise, exit: a.exit, drift: a.drift, i0: a.items[0] ?? 0, i1: a.items[1] ?? 0, i2: a.items[2] ?? 0 }).forEach(([k, v]) => el.style.setProperty(`--a-${k}`, String(v)));
      }
      const weeks = page.current?.querySelector<HTMLElement>('.mlam-week-journey:not([data-deck])');
      if (weeks) {
        const timeline = mlamWeeksTimeline(-weeks.getBoundingClientRect().top, weekHeight, weekOverflows);
        weeks.querySelectorAll<HTMLElement>('.mlam-week').forEach((card, index) => {
          const state = timeline[index];
          if (!state) return;
          const next = timeline[index + 1]?.entry ?? 0;
          card.style.setProperty('--frame-y', `${(1 - state.entry) * weekHeight - state.read}px`);
          card.style.setProperty('--frame-depth', String(next));
          card.style.setProperty('--frame-drift', `${state.drift}px`);
          card.style.setProperty('--frame-shade', String(index === 3 ? mlamFourthShade(next) : next));
          card.toggleAttribute('data-covered', next >= 1);
          // Water video lives only while its week rests unmoving and uncovered.
          card.toggleAttribute('data-resting', state.entry >= 1 && next <= 0);
        });
        weeks.toggleAttribute('data-water-visible', (timeline[1]?.entry ?? 0) < 1 || ((timeline[2]?.entry ?? 0) < 1 && (timeline[1]?.entry ?? 0) > 0));
      }
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const onResize = () => { measure(); request(); }; measure(); paint(); void document.fonts.ready.then(onResize); window.addEventListener('scroll', request, { passive: true }); window.addEventListener('resize', onResize);
    const observer = new IntersectionObserver(entries => { entries.forEach(entry => { entry.target.setAttribute('data-visible', String(entry.isIntersecting)); }); }, { threshold: .2 });
    page.current?.querySelectorAll('.mlam-reveal').forEach(el => observer.observe(el));
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener('scroll',request); window.removeEventListener('resize',onResize); };
  }, []);
  let marks = 0;
  const hl = (text: string) => mlamHighlights(text).map((part, i) => part.mark ? <mark className="mlam-hl" data-style={marks++ % 6} key={i}>{part.text}</mark> : <Fragment key={i}>{part.text}</Fragment>);
  /* The weeks and the three parts of a Mystic Message open on a tap: an overview first, the detail when they want it.
     What gets opened is counted, so we can see what people are curious about. The weeks are a short deck of cards in the page’s
     own scroll, so a reader can move through them quickly. */
  const [openWeeks, setOpenWeeks] = useState<number[]>([]);
  const [openParts, setOpenParts] = useState<number[]>([]);
  const toggleWeek = (n: number) => setOpenWeeks(list => { const on = !list.includes(n); if (on) track('week_expanded', { week: n }); return on ? [...list, n] : list.filter(x => x !== n); });
  const togglePart = (i: number, title: string) => setOpenParts(list => { const on = !list.includes(i); if (on) track('mystic_message_part_expanded', { part: title }); return on ? [...list, i] : list.filter(x => x !== i); });
  const renderWeek = (week: (typeof MLAM_WEEKS)[number]) => {
    // The first `follows` points complete the summary sentence; the rest stand alone.
    const clauses = week.bullets.slice(0, week.follows);
    const alone = week.bullets.slice(week.follows);
    const open = openWeeks.includes(week.number);
    return <article className="mlam-week mlam-week-revised" data-week={week.number} data-open={open || undefined} key={week.number}>
    <div className="mlam-week-content">
      <header className="mlam-week-heading" onClick={e => { if (!(e.target as HTMLElement).closest('button')) toggleWeek(week.number); }}><div className="mlam-week-art"><img src={STEP_ART[week.number - 1]} alt={STEP_ALT[week.number - 1]} width={303} height={1024} loading="eager" /></div><div><p className="mlam-kicker"><b>Week {week.number} / Step {week.number}</b><span className="mlam-step"><i aria-hidden="true"> · </i>{week.step}</span></p><h3>{week.headline}</h3><p className="mlam-week-sub">{week.sub}</p></div><button type="button" className="mlam-week-bar" aria-expanded={open} aria-controls={`mlam-week-more-${week.number}`} aria-label={`${open ? 'Close' : 'Open'} Week ${week.number}: ${week.step}`} onClick={() => toggleWeek(week.number)}><i className="mlam-chev" aria-hidden="true" /></button></header>
      <div className="mlam-disclose" id={`mlam-week-more-${week.number}`} data-open={open || undefined} inert={!open || undefined}><div className="mlam-disclose-in">
      <p className="mlam-week-summary">{week.summary}</p>
      {clauses.length > 0 && <ul className="mlam-week-points mlam-week-follows">{clauses.map((bullet, index) => <li key={bullet}><span className="mlam-point-mark" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><span className="mlam-point-clause">{hl(bullet)}</span></li>)}</ul>}
      {clauses.length > 0 && <hr className="mlam-point-break" />}
      <ul className="mlam-week-points">{alone.map((bullet, index) => <li key={bullet}><span className="mlam-point-mark" aria-hidden="true">{String(week.follows + index + 1).padStart(2, '0')}</span><span>{hl(bullet)}</span></li>)}
        {HYPNO_ON && week.immersive && <li className="mlam-immersive-point"><MlamScenicVideo src={week.number === 2 ? lakeMotion.url : riverMotion.url} poster={week.number === 2 ? lakePoster.url : riverPoster.url} /><div className="mlam-immersive-copy"><span className="mlam-immersive-label">Hypnotherapy · Session {week.number - 1}</span><span>{week.immersive}</span></div><Button variant="ghost" className="mlam-immersive-info" aria-label={`About ${week.immersive}`} onClick={() => openModal(week.number === 2 ? 'lake' : 'river')}><Info size={20} /></Button></li>}
      </ul>
      {HYPNO_ON && week.immersive && <p className="mlam-session-access">A live virtual group session with a licensed clinical hypnotherapist, and a take-home recording that’s yours for life.</p>}
      {PANEL_ON && week.number === 5 && <div className="mlam-week-panel"><p>In Week 5, you’ll present your <em className="mlam-panel-script">Mystic Message</em> to a diverse group of people handpicked by Mystic. Their live reactions and feedback will help you keep evolving it.</p><Button className="mlam-panel-cta" onClick={() => openModal('panel')}>Meet your audience<ArrowUpRight size={18} /></Button></div>}
      </div></div>
    </div>
  </article>;
  };
  return <main className="mlam-page" ref={page} style={{ '--doc-font':font, '--doc-size':size, '--doc-color':textColor, '--doc-bg':background } as CSSProperties}>
    <MlamIntro />
    <MlamBar />
    <h1 className="sr-only">Market like a Mystic</h1>
    <section className="mlam-opening" ref={opening} aria-label="From the document to the heart"><div className="mlam-stage" ref={stage}>
      <div className="mlam-document mlam-studio" data-design-started={designStarted || undefined} style={{ '--doc-font':font, '--doc-size':size, '--doc-color':textColor, '--doc-bg':background, '--tools-opacity':designStarted ? 1 : .46 } as CSSProperties}>
        {/* The old studio menu (MLaM · based on The Mystic Method) is replaced by the fixed MlamBar; this empty div keeps its space.
        <div className="mlam-app-menu"><span className="mlam-studio-mark">MLaM</span><span className="mlam-menu-from"><span className="mlam-menu-lower">based on</span> <Button variant="link" className="mlam-menu-method" onClick={() => openModal('method')}>The Mystic Method</Button></span></div> */}
        <div className="mlam-app-menu mlam-bar-space" aria-hidden="true" />
        <div className="mlam-toolbar" role="toolbar" aria-label="Studio tools" onPointerDownCapture={() => { setDesignStarted(true); setToolbarEngaged(true); }} onFocusCapture={() => { setDesignStarted(true); setToolbarEngaged(true); }}>
          <Popover open={fontMenuOpen} onOpenChange={setFontMenuOpen}><PopoverTrigger asChild><Button variant="ghost" className="mlam-tool mlam-tool-type" aria-label="Choose typeface"><img src={studioType} alt="" width={1024} height={1024} /><span className="mlam-tool-tag mlam-font-name" ref={fontTag}><span>{FONTS.find(f => f.value === font)?.name ?? 'Font'}</span></span></Button></PopoverTrigger><PopoverContent className="mlam-font-menu" align="start" sideOffset={12}><div role="group" aria-label="Typefaces">{FONTS.map(f => <Button variant="ghost" key={f.name} className="mlam-font-option" aria-pressed={font === f.value} onClick={() => { changeFont(f.value); setFontMenuOpen(false); }}><span style={{ fontFamily: f.value }}>Mystic</span><small>{f.name}</small>{font === f.value && <Check size={16} />}</Button>)}</div></PopoverContent></Popover>
          <label className="mlam-tool mlam-tool-size mlam-size-control"><span className="mlam-tool-glyph" aria-hidden="true" style={{ fontFamily: font }}>Aa</span><input aria-label="Font size" type="range" min={32} max={160} value={size} onChange={e => { stopSizeMotion(); setSize(Number(e.target.value)); }} /><output className="mlam-tool-tag">{size} pt</output></label>
          <Popover><PopoverTrigger asChild><Button variant="ghost" className="mlam-tool mlam-tool-palette" aria-label="Text and page colors"><img src={studioPalette} alt="" width={1024} height={1024} /><span className="mlam-tool-dot" aria-hidden="true" /><span className="mlam-tool-tag">Colors</span></Button></PopoverTrigger><PopoverContent className="mlam-colors">{[['Page color',background,setBackground],['Text color',textColor,setTextColor]].map(([label,value,setter]) => <fieldset key={String(label)}><legend>{String(label)}</legend><div className="mlam-swatches">{COLORS.map(c => <Button key={c.name} className="mlam-swatch" aria-label={`${label}: ${c.name}`} aria-pressed={value===c.token} style={{'--swatch':c.token} as CSSProperties} onClick={() => { if (typeof setter==='function') setter(c.token); }} />)}</div></fieldset>)}</PopoverContent></Popover>
          <Button variant="ghost" className="mlam-tool mlam-tool-dice mlam-random-trigger" aria-label="Randomize document design" title="Randomize document design" onClick={shuffleFrom}><Shuffle size={18} aria-hidden="true" /><span className="mlam-tool-tag">Surprise me</span></Button>
        </div>
        <div className="mlam-document-page"><div className="mlam-document-hero">
          <p className="mlam-document-copy" aria-label={MLAM_HEADLINE.join(' ')}>{MLAM_HEADLINE.map((w,i)=><Fragment key={i}>{i>0&&' '}<span className="mlam-slot" data-slot={i} data-word={w} aria-hidden="true">{Array.from(w).map((letter,j)=><span className="mlam-glyph" key={j}>{letter}</span>)}</span></Fragment>)}<span className="mlam-lyric" aria-hidden="true" /></p>
          <div className="mlam-opening-shuffle" data-visible={!designStarted} aria-hidden={designStarted} inert={designStarted}><span className="mlam-shuffle-callout" aria-hidden="true">tap<ArrowRight /></span><Button type="button" className="mlam-opening-shuffle-button" aria-label="Shuffle design" onClick={shuffleFrom}><Shuffle aria-hidden="true" /></Button></div>
        </div></div>
        <MlamTrack textColor={textColor} background={background} font={font} designStarted={designStarted} toolbarEngaged={toolbarEngaged} slideshowActive={false /* the song keeps playing through the slideshow; pass slideshowActive to fade it out and hide the player again */} />
      </div>
      <div className="mlam-heart"><img src={heart} width={1536} height={1024} fetchPriority="high" alt="A radiant painted heart surrounded by flowing psychedelic petals" /><p className="mlam-heart-copy"><span><span className="mlam-heart-word">Is</span> <span className="mlam-heart-word">your</span> <span className="mlam-heart-word">brand</span></span><em className="mlam-heart-stack"><span className="sr-only">unforgettable?</span><span aria-hidden="true"><span className="mlam-heart-word">Un-</span><span className="mlam-heart-word">forget-</span><span className="mlam-heart-word">table?</span></span></em></p></div>
      <MlamIcons onJump={index => {
        const el = opening.current;
        if (!el) return;
        const h = parseFloat(page.current?.style.getPropertyValue('--scene-vh') ?? '') || window.innerHeight;
        const destination = index < 0 ? 2.2 : index >= MLAM_ICONS_COUNT ? MLAM_ICONS_START + MLAM_ICONS_SPAN + .8 : MLAM_ICONS_START + index * 1.25 + .6;
        window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top + destination * h, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      }} />
      <div className="mlam-glam" role="img" aria-label="Market like a Mystic—chrome lettering and glowing pink and yellow neon."><div className="mlam-glam-atmosphere" style={{ '--glam-art': `url(${glamAtmosphere})` } as CSSProperties} />{pick ? <figure className="mlam-glam-pick"><img src={pick.art} alt={pick.alt} width={1080} height={1350} /><figcaption>Your pick · {pick.name}</figcaption></figure> : <img src={glam} alt="" width={1152} height={768} fetchPriority="high" />}<span className="mlam-glam-caption">A 5-week experiential program · January 2027</span></div>
    </div></section>
    <section className="mlam-section mlam-program"><div className="mlam-audience-backdrop" aria-hidden="true" /><div className="mlam-program-pin" ref={pin}><div className="mlam-program-frame"><img className="mlam-program-card" src={mysticCard.url} alt="Find your Mystic Message in 5 Weeks. With The Midlife Mystic." width={1060} height={1484} loading="eager" /></div></div>
      <div className="mlam-audience" ref={audience}><div className="mlam-audience-frame">
        <div className="mlam-audience-who">
          <p className="mlam-audience-kicker">Market Like a Mystic is for</p>
          <ul className="mlam-audience-list"><li style={{'--i':'var(--a-i0)'} as CSSProperties}><span>artists,</span></li><li style={{'--i':'var(--a-i1)'} as CSSProperties}><span>creators,</span></li><li style={{'--i':'var(--a-i2)'} as CSSProperties}><span>and <em>visionaries,</em></span></li></ul>
          <p className="mlam-audience-impact">who are already<br />good enough.</p>
        </div>
        <p className="mlam-audience-promise">In 5 weeks, you’ll clarify your <em>Mystic Message</em> and use it to make <strong>five real pieces of marketing</strong>: an email, a social post, website copy, a paid ad, and one of your choosing.</p>
      </div></div>
      <div className="mlam-greats">
        <p className="mlam-greats-kicker">The thing nobody tells you</p>
        <h2 className="mlam-greats-title">You don’t need to get any better.</h2>
        <p className="mlam-reveal">Marketing is shaping perception. That’s all it is. Every post, every email, every word on your website shapes how people see you.</p>
        <p className="mlam-reveal">Look at the people we call legendary, in any field. Their work was extraordinary, and so was the way the world came to see them. Part of what made them legends is something you could call marketing.</p>
        <p className="mlam-reveal mlam-greats-turn">Great work matters. But on its own, it doesn’t decide what you get paid for it.</p>
        <p className="mlam-reveal">What you’re paid comes from how people value you. And how people value you is shaped by how you market yourself.</p>
        <p className="mlam-reveal mlam-greats-land">So you don’t need to work harder. You’re already so good. Learn to shape how you’re seen, and you get to go back to simply loving your work.</p>
      </div>
      <h2 className="mlam-outcomes-heading" id="mlam-message">What is a Mystic Message?</h2>
      <p className="mlam-outcomes-lead">Your Mystic Message is what marketers refer to as a brand. But your Mystic Message is much more than a brand.</p>
      <p className="mlam-outcomes-bridge mlam-reveal">Your Mystic Message<br />includes your&hellip;</p>
      <ol className="mlam-outcomes">{([['Story','You already know your personal story is a critical ingredient to your success. The question is, what’s the right way to share it?'],['Value','Reaching a larger audience requires being exceedingly clear—on an intuitive level—about the unique benefit you offer.'],['Personality','This is where you get to not just have fun, but do it in a way that’s good for business.']] as const).map(([title,text],i)=><li className="mlam-reveal mlam-part-tap" key={title} data-open={openParts.includes(i) || undefined} onClick={e => { if (!(e.target as HTMLElement).closest('button')) togglePart(i, title); }}><div className="mlam-outcome-art"><img src={[step2, step1, step3][i]} alt="" width={303} height={1024} loading="eager" /><span>0{i+1}</span></div><div className="mlam-outcome-copy"><h3><button type="button" className="mlam-part-toggle" aria-expanded={openParts.includes(i)} aria-controls={`mlam-part-${i}`} onClick={() => togglePart(i, title)}>{title}<i className="mlam-chev" aria-hidden="true" /></button></h3><div className="mlam-disclose" id={`mlam-part-${i}`} data-open={openParts.includes(i) || undefined} inert={!openParts.includes(i) || undefined}><div className="mlam-disclose-in"><p>{text}</p></div></div></div></li>)}</ol>
      <p className="mlam-callout"><span className="mlam-callout-kicker" aria-hidden="true">✦</span><span className="mlam-callout-opening mlam-reveal"><em className="mlam-callout-title" data-text="Market like a Mystic">Market like a Mystic</em>{' '}is a <span className="mlam-callout-strong">new approach</span> to marketing, created by a</span>{' '}<span className="mlam-callout-credentials mlam-reveal"><em>former Tesla designer,</em>{' '}<em>Stanford lecturer,</em></span>{' '}<span className="mlam-callout-inventor mlam-reveal">named inventor on over <span className="mlam-callout-patents"><span className="mlam-callout-num">100</span>{' '}patents,</span></span>{' '}<span className="mlam-callout-belief mlam-reveal">and believer in the power of <em>good ideas</em>{' '}to change the world.</span></p>
    </section>
    <section className="mlam-section mlam-look"><p className="mlam-reveal mlam-look-big">Take a good look around.</p><p className="mlam-reveal">This is the last time you’ll be right here. Once you take charge of how you’re seen, it’s up to you to decide who you want to be.</p><p className="mlam-reveal">One day you’ll look back on this moment and miss it. It’s a special one.</p></section>
    <section className="mlam-section mlam-agenda" id="mlam-agenda"><div className="mlam-agenda-head"><h2>Find your <a className="mlam-msg-link" href="#top" onClick={e => { e.preventDefault(); track('agenda_mystic_message_link'); veilToTop(); }}>Mystic Message</a> in 5&nbsp;weeks</h2><p className="mlam-agenda-date">Starting January 11, 2027</p></div>
      <div className="mlam-week-journey" data-deck><div className="mlam-week-stack">{MLAM_WEEKS.map(renderWeek)}</div></div>
    </section>
    {/* Instructor section, hidden for now (Mystic wants to bring it back later).
    <section className="mlam-section mlam-teacher"><div><p className="mlam-kicker">Who’s the instructor?</p><h2>Hi, I’m<br /><span className="mlam-signature">Mystic.</span></h2><img src={portrait.url} alt="Mystic smiling outdoors" width={443} height={614} loading="eager" /><div className="mlam-credentials"><div><strong>25+</strong>years in design</div><div><strong>100+</strong>Patents as an inventor</div></div></div><div><p>I spent my career creating work that reached global audiences—from art-directing global ad campaigns for the world’s biggest brands to designing product experiences used by millions around the world.</p><p>Along the way, I developed a simple 5-step process for producing outstanding creative work. <strong>I’ve taught it at Stanford University.</strong></p><p>And now I’m excited to teach it to you.</p><p className="mlam-loose">–Mystic</p></div></section> */}
    <MlamJoin id="mlam-join-1" />
    {/* “Bring it to your team” is hidden for now; Mystic may bring it back. */}
    {false && <MlamTeam formId="mlam-team-1" />}
    <section className="mlam-section mlam-testimonials"><h2>What have others said?</h2><p className="mlam-testimonials-intro">The warm words of participants from past programs.</p><ul className="mlam-quotes">{TESTIMONIALS.map(item=><li key={item.name}><img className="mlam-quote-photo" src={item.photo.url} alt={item.alt} width={176} height={176} loading="eager" /><blockquote>{item.quote.split(/\n\n/).map((paragraph, i) => <p key={i}>{paragraph}</p>)}</blockquote><div className="mlam-quote-person"><p>{item.name}<small>{item.role}</small></p></div></li>)}</ul></section>
    <MlamJoin id="mlam-join-2" />
    {/* “Bring it to your team” is hidden for now; Mystic may bring it back. */}
    {false && <MlamTeam formId="mlam-team-2" />}
    <footer className="mlam-footer"><a className="mlam-footer-method" href="https://mysticmethod.com" target="_blank" rel="noopener noreferrer">The Mystic Method</a><span>MLaM · January 2027</span></footer>
    <Dialog open={modalOpen} onOpenChange={setModalOpen}><DialogContent className="mlam-dialog" overlayClassName="mlam-dialog-overlay" onOpenAutoFocus={e=>e.preventDefault()}>
      {modal!=='method'&&<p className="mlam-dialog-eyebrow">Market like a Mystic</p>}
      <DialogTitle>{modal==='lake'||modal==='river'?(MLAM_WEEKS[modal==='lake'?1:2]?.immersive):modal==='panel'?'Meet your audience':modal==='experience'?'An experiential program':'The Mystic Method'}</DialogTitle>
      <DialogDescription>{modal==='lake'?'Hypnotherapy · Session 1, Week 2':modal==='river'?'Hypnotherapy · Session 2, Week 3':modal==='panel'?'A diverse panel of 5 audience members handpicked by Mystic.':modal==='experience'?'A guided 5-week journey based on The Mystic Method, combining practical business skills with deeper transformation to create and launch a fresh marketing approach.':'A simple 5-step practice for connecting with the intuition that helps you do your best work.'}</DialogDescription>
      {modal==='lake'||modal==='river'?<div className="mlam-dialog-details">{(HYPNO_COPY[modal]).map(t=><p key={t}>{t}</p>)}</div>:modal==='panel'?<><ol className="mlam-panel-list">{Array.from({length:5},(_,i)=><li key={i}><span className="mlam-panel-avatar"><img src={[panel1,panel2,panel3,panel4,panel5][i]} width={384} height={640} alt={['A llama in glasses','A crowned frog','A cat with headphones','A duck in a bow tie','A space raccoon'][i]} /></span><span>Panelist 0{i+1}<small>To be announced</small></span></li>)}</ol><MlamCall panel formId="mlam-after-testimonials" onMethod={() => openModal('method')} /></>:modal==='experience'?<div className="mlam-dialog-details"><div><h3>Learn together</h3><p>Mystic guides you from ideation to execution in interactive live workshops, with Q&A and support at every step. Learn alongside others around the world.</p></div><div><h3>Go deeper</h3><p>Two guided hypnotherapy experiences in Weeks 2 and 3, led by a licensed clinical hypnotherapist, connect personal transformation to your creative direction.</p></div></div>:<ol className="mlam-dialog-steps">{METHOD_STEPS.map(([word,full],i)=><li key={word}><span>{i+1}</span><div><strong>{word}</strong><small>{full}</small></div></li>)}</ol>}
      {modal==='method'&&<Button asChild className="mlam-dialog-away"><a href="https://mysticmethod.com" target="_blank" rel="noopener noreferrer">Try it</a></Button>}
    </DialogContent></Dialog>

  </main>;
}
