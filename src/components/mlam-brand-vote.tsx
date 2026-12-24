import { useEffect, useRef, useState } from 'react';
import cubist from '@/assets/mlam/brand-cubist.webp';
import classic from '@/assets/mlam/brand-classic.webp';
import punk from '@/assets/mlam/brand-punk.webp';
import '@/mlam-brand-vote.css';

/* The first thing people see: three directions for the Market Like a Mystic brand, each a poster.
   Choosing one is a vote for what the brand becomes. Votes go to the midlife-mystic Supabase project
   through two functions only (cast_brand_vote, brand_vote_tally): one vote per browser, changeable,
   no names or emails. Counts show once enough people have voted. */

type Key = 'cubist' | 'classic' | 'punk';
type Direction = { key: Key; numeral: string; name: string; art: string; alt: string; mood: string; palette: [string, string][]; type: string; typeFont: string };

const DIRECTIONS: Direction[] = [
  { key: 'cubist', numeral: 'I', name: 'The Cubist', art: cubist, alt: 'Market Like a Mystic painted as a cubist portrait, the letters of ARTIST glowing pink and yellow',
    mood: 'Heavy, real, introspective. Nostalgia and a little sadness, painted in fractured planes.',
    palette: [['Charcoal', '#2a2a2e'], ['Ochre', '#b8862b'], ['Cadmium', '#f2c14e'], ['Mystic pink', '#ec4c8c'], ['Bone', '#efe6d6']],
    type: 'Painted serif', typeFont: "'Fraunces', Georgia, serif" },
  { key: 'classic', numeral: 'II', name: 'The Modernist', art: classic, alt: 'Market Like a Mystic as a striped mid-century wordmark, with an eye whose pupil is a crescent moon',
    mood: 'Classic and certain, in the line of Paul Rand. One stripe out of place.',
    palette: [['Ink', '#141414'], ['Cream', '#f3ead8'], ['Mustard', '#e0a526'], ['Mystic pink', '#ec4c8c']],
    type: 'Striped slab', typeFont: "'Alfa Slab One', 'Rockwell', serif" },
  { key: 'punk', numeral: 'III', name: 'The Rebel', art: punk, alt: 'Market Like a Mystic hand-lettered in frantic ink on a sketchbook page, ARTIST circled in highlighter',
    mood: 'A sketchbook exploding with ideas. Messy, loud, alive, and one sign to hold on to.',
    palette: [['Ink', '#111111'], ['Mystic pink', '#ec4c8c'], ['Highlighter', '#ffe24a'], ['Cobalt', '#2f5bea'], ['Emerald', '#18a36b'], ['Tangerine', '#ff7a1a'], ['Violet', '#8b5cf6']],
    type: 'Hand-drawn marker', typeFont: "'Permanent Marker', 'Comic Sans MS', cursive" },
];

const SB = 'https://gnxytgyakfpplgbwnbij.supabase.co/rest/v1/rpc/', SBK = 'sb_publishable_ZCNNbOQYQL9xx_wuzZUciA_BW7q6IH3';
const STORE = 'mlam-brand-vote', SHOW_RESULTS_AT = 25;
const rpc = (fn: string, body: object) => fetch(SB + fn, { method: 'POST', headers: { apikey: SBK, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
const capture = (event: string, props: Record<string, string>) => { try { (window as unknown as { posthog?: { capture: (e: string, p: object) => void } }).posthog?.capture(event, props); } catch { /* analytics is optional */ } };
type Saved = { visitor: string; direction?: Key; seen?: boolean };
const load = (): Saved => {
  try { const s = JSON.parse(localStorage.getItem(STORE) || 'null'); if (s?.visitor) return s; } catch { /* fresh */ }
  return { visitor: (crypto.randomUUID?.() || String(Math.random()).slice(2) + Date.now()).replace(/-/g, '') };
};
const save = (s: Saved) => { try { localStorage.setItem(STORE, JSON.stringify(s)); } catch { /* private mode */ } };

/* MARKET LIKE A MYSTIC, with the six letters that spell ARTIST marked */
const WORD = 'MARKET LIKE A MYSTIC', ARTIST_AT = [1, 2, 5, 8, 16, 17];

export function MlamBrandVote() {
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [saved, setSaved] = useState<Saved | null>(null);
  const [active, setActive] = useState(0);
  const [tally, setTally] = useState<Record<string, number> | null>(null);
  const [sending, setSending] = useState<Key | null>(null);
  const [error, setError] = useState('');
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = load(); setSaved(s);
    const forced = /[?&]vote\b/.test(location.search);
    if (!s.direction && !s.seen || forced) { setOpen(true); document.documentElement.classList.add('bv-lock'); }
    capture('brand_vote_shown', { voted: s.direction || 'none' });
  }, []);

  const total = tally ? Object.values(tally).reduce((a, b) => a + b, 0) : 0;
  const refresh = () => rpc('brand_vote_tally', {}).then(r => r.ok ? r.json() : []).then((rows: { direction: string; votes: number }[]) => setTally(Object.fromEntries(rows.map(r => [r.direction, Number(r.votes)])))).catch(() => {});

  const vote = async (k: Key) => {
    if (!saved || sending) return;
    setSending(k); setError('');
    try {
      const src = new URLSearchParams(location.search).get('ref') || '';
      const r = await rpc('cast_brand_vote', { p_visitor: saved.visitor, p_direction: k, p_source: src || null });
      if (!r.ok) throw new Error(String(r.status));
      const next = { ...saved, direction: k, seen: true }; setSaved(next); save(next);
      capture('brand_vote_cast', { direction: k });
      refresh();
    } catch { setError('That didn’t go through. Check your connection and try again.'); }
    setSending(null);
  };

  const close = () => {
    if (saved) { const next = { ...saved, seen: true }; setSaved(next); save(next); }
    setLeaving(true); document.documentElement.classList.remove('bv-lock');
    capture('brand_vote_closed', { voted: saved?.direction || 'none' });
    setTimeout(() => setOpen(false), 700);
  };

  const onScroll = () => { const el = track.current; if (!el) return; const w = el.firstElementChild ? (el.firstElementChild as HTMLElement).offsetWidth : el.clientWidth; setActive(Math.max(0, Math.min(2, Math.round(el.scrollLeft / (w + 16))))); };
  const go = (i: number) => { const el = track.current; if (!el) return; const card = el.children[i] as HTMLElement; el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: 'smooth' }); };
  useEffect(() => { if (open) setTimeout(() => go(0), 0); }, [open]);

  if (!open) return null;
  const voted = saved?.direction;
  return <div className={`bv${leaving ? ' bv-leave' : ''}${voted ? ' bv-voted' : ''}`} role="dialog" aria-modal="true" aria-label="Choose the direction of the Market Like a Mystic brand">
    <div className="bv-head">
      <p className="bv-word" aria-label="Market Like a Mystic">{WORD.split('').map((ch, i) => <span key={i} className={ARTIST_AT.includes(i) ? 'bv-a' : undefined} style={{ '--k': ARTIST_AT.indexOf(i) } as React.CSSProperties}>{ch === ' ' ? '\u00a0' : ch}</span>)}</p>
      <h2 className="bv-title">Choose what this becomes.</h2>
      <p className="bv-sub">Three directions for the brand. Your choice is a vote for the one we take.</p>
    </div>
    <div className="bv-track" ref={track} onScroll={onScroll}>
      {DIRECTIONS.map((d, i) => {
        const pct = tally && total ? Math.round(((tally[d.key] || 0) / total) * 100) : 0;
        return <article key={d.key} className={`bv-card bv-${d.key}${voted === d.key ? ' bv-mine' : ''}${i === active ? ' bv-on' : ''}`} onClick={() => { if (i !== active) { setActive(i); go(i); } }} aria-label={d.name}>
          <div className="bv-poster"><img src={d.art} alt={d.alt} loading={i ? 'lazy' : 'eager'} decoding="async" draggable={false} /></div>
          <div className="bv-id">
            <p className="bv-name"><span className="bv-num">{d.numeral}</span>{d.name}</p>
            <p className="bv-mood">{d.mood}</p>
            <div className="bv-meta">
              <span className="bv-swatches" aria-label={'Palette: ' + d.palette.map(p => p[0]).join(', ')}>{d.palette.map(([n, c]) => <i key={n} title={n} style={{ background: c }} />)}</span>
              <span className="bv-type" style={{ fontFamily: d.typeFont }}>Aa <small>{d.type}</small></span>
            </div>
            {voted === d.key && <p className="bv-yours">Your vote <span aria-hidden="true">✓</span></p>}
            {voted && total >= SHOW_RESULTS_AT && <div className="bv-bar" aria-label={`${pct}% of votes`}><b style={{ width: pct + '%' }} /><span>{pct}%</span></div>}
          </div>
        </article>;
      })}
    </div>
    <div className="bv-dots" aria-hidden="true">{DIRECTIONS.map((d, i) => <button key={d.key} type="button" tabIndex={-1} className={i === active ? 'on' : ''} onClick={() => go(i)} />)}</div>
    <div className="bv-foot">
      {error && <p className="bv-err" role="alert">{error}</p>}
      {!voted && <button type="button" className="bv-pick" disabled={!!sending} onClick={() => vote(DIRECTIONS[active].key)}>{sending ? 'Casting your vote…' : <>Vote for {DIRECTIONS[active].name}</>}</button>}
      {voted && <>
        <p className="bv-thanks">{voted === DIRECTIONS[active].key ? 'Thank you. ' : <button type="button" className="bv-change" disabled={!!sending} onClick={() => vote(DIRECTIONS[active].key)}>Change my vote to {DIRECTIONS[active].name}</button>}
          {voted === DIRECTIONS[active].key && (total >= SHOW_RESULTS_AT ? `${total} votes so far.` : `Results open at ${SHOW_RESULTS_AT} votes.`)}</p>
        <button type="button" className="bv-enter" onClick={close}>See the program <span aria-hidden="true">→</span></button></>}
      {!voted && <button type="button" className="bv-skip" onClick={close}>Skip to the program</button>}
    </div>
  </div>;
}
