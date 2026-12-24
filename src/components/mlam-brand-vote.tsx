import { useEffect, useRef, useState } from 'react';
import cubist from '@/assets/mlam/brand-cubist.webp';
import classic from '@/assets/mlam/brand-classic.webp';
import punk from '@/assets/mlam/brand-punk.webp';
import '@/mlam-brand-vote.css';

/* The first thing people see: three directions for the Market Like a Mystic brand, each a poster.
   Choosing one is a vote for what the brand becomes. Everything goes to the midlife-mystic Supabase project
   through security-definer functions only: cast_brand_vote and brand_vote_tally (one vote per browser,
   changeable), brand_vote_email (the voter’s email, for the results), brand_comment and brand_comments_list
   (one comment per voter; set brand_comments.hidden to take one down). After voting, people leave their email
   to see the results: shown at once past SHOW_RESULTS_AT votes, otherwise sent on RESULTS_DATE. */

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
const STORE = 'mlam-brand-vote', SHOW_RESULTS_AT = 25, RESULTS_DATE = 'Thursday, January 7';
const rpc = (fn: string, body: object) => fetch(SB + fn, { method: 'POST', headers: { apikey: SBK, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
const capture = (event: string, props: Record<string, string>) => { try { (window as unknown as { posthog?: { capture: (e: string, p: object) => void } }).posthog?.capture(event, props); } catch { /* analytics is optional */ } };
type Saved = { visitor: string; direction?: Key; seen?: boolean; email?: string; commented?: boolean };
type Note = { direction: Key; name: string | null; body: string; created_at: string };
const EMAIL_OK = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const ago = (iso: string) => { const m = Math.max(1, Math.round((Date.now() - Date.parse(iso)) / 60000)); return m < 60 ? `${m}m` : m < 1440 ? `${Math.round(m / 60)}h` : `${Math.round(m / 1440)}d`; };
const noBlur = (e: React.MouseEvent) => e.preventDefault(); // keeps the keyboard up when a button is tapped mid-typing
const load = (): Saved => {
  try { const s = JSON.parse(localStorage.getItem(STORE) || 'null'); if (s?.visitor) return s; } catch { /* fresh */ }
  return { visitor: (crypto.randomUUID?.() || String(Math.random()).slice(2) + Date.now()).replace(/-/g, '') };
};
const save = (s: Saved) => { try { localStorage.setItem(STORE, JSON.stringify(s)); } catch { /* private mode */ } };

/* MARKET LIKE A MYSTIC, with the six letters that spell ARTIST marked */
const WORD = 'MARKET LIKE A MYSTIC', ARTIST_AT = [1, 2, 5, 8, 16, 17];

/* the poster this visitor voted for (or null), kept in step when they vote or change it */
export function useBrandPick() {
  const [pick, setPick] = useState<{ key: Key; name: string; art: string; alt: string } | null>(null);
  useEffect(() => {
    const read = () => { const k = load().direction; const d = DIRECTIONS.find(x => x.key === k); setPick(d ? { key: d.key, name: d.name, art: d.art, alt: d.alt } : null); };
    read(); addEventListener('mlam-brand-vote', read); return () => removeEventListener('mlam-brand-vote', read);
  }, []);
  return pick;
}

export function MlamBrandVote() {
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [saved, setSaved] = useState<Saved | null>(null);
  const [active, setActive] = useState(0);
  const [tally, setTally] = useState<Record<string, number> | null>(null);
  const [sending, setSending] = useState<Key | null>(null);
  const [error, setError] = useState('');
  const [stage, setStage] = useState<'cards' | 'after'>('cards');
  const [email, setEmail] = useState('');
  const [emailErr, setEmailErr] = useState(false);
  const [notes, setNotes] = useState<Note[]>([]);
  const [name, setName] = useState('');
  const [body, setBody] = useState('');
  const [bodyErr, setBodyErr] = useState(false);
  const [busy, setBusy] = useState('');
  const [noteOpen, setNoteOpen] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = load(); setSaved(s); if (s.email) setEmail(s.email);
    const forced = /[?&]vote\b/.test(location.search);
    void forced; setOpen(true); document.documentElement.classList.add('bv-lock'); if (s.direction) { refresh(); loadNotes(); }
    capture('brand_vote_shown', { voted: s.direction || 'none' });
  }, []);

  const total = tally ? Object.values(tally).reduce((a, b) => a + b, 0) : 0;
  const refresh = () => rpc('brand_vote_tally', {}).then(r => r.ok ? r.json() : []).then((rows: { direction: string; votes: number }[]) => setTally(Object.fromEntries(rows.map(r => [r.direction, Number(r.votes)])))).catch(() => {});

  const loadNotes = () => rpc('brand_comments_list', {}).then(r => r.ok ? r.json() : []).then((rows: Note[]) => setNotes(rows)).catch(() => {});

  const sendEmail = async () => {
    if (!saved || busy) return;
    const v = email.trim();
    if (!EMAIL_OK.test(v)) { setEmailErr(true); return; }
    setBusy('email'); setError('');
    try {
      const r = await rpc('brand_vote_email', { p_visitor: saved.visitor, p_email: v });
      if (!r.ok) throw new Error(String(r.status));
      const next = { ...saved, email: v.toLowerCase() }; setSaved(next); save(next);
      capture('brand_vote_email', { direction: saved.direction || '' });
      refresh();
    } catch { setError('That didn’t go through. Check your connection and try again.'); }
    setBusy('');
  };

  const sendNote = async () => {
    if (!saved || busy) return;
    if (body.trim().length < 2) { setBodyErr(true); return; }
    setBusy('note'); setError('');
    try {
      const r = await rpc('brand_comment', { p_visitor: saved.visitor, p_name: name.trim().slice(0, 40), p_body: body.trim().slice(0, 400) });
      if (!r.ok) throw new Error(String(r.status));
      const next = { ...saved, commented: true }; setSaved(next); save(next);
      capture('brand_vote_comment', { direction: saved.direction || '' });
      setBody(''); setNoteOpen(false); loadNotes();
    } catch { setError('That didn’t go through. Check your connection and try again.'); }
    setBusy('');
  };

  /* forms-on-phones rule 8: once the tap has focused a field, glide it to the middle of the space above the keyboard */
  const lift = (e: React.FocusEvent<HTMLElement>) => {
    const el = e.currentTarget, box = sheet.current; if (!box) return;
    setTimeout(() => {
      const vh = window.visualViewport?.height || window.innerHeight, r = el.getBoundingClientRect();
      const want = vh / 2 - r.height / 2, off = r.top - want;
      if (Math.abs(off) > 14) box.scrollBy({ top: off, behavior: 'smooth' });
    }, 320);
  };

  const vote = async (k: Key) => {
    if (!saved || sending) return;
    setSending(k); setError('');
    try {
      const src = new URLSearchParams(location.search).get('ref') || '';
      const r = await rpc('cast_brand_vote', { p_visitor: saved.visitor, p_direction: k, p_source: src || null });
      if (!r.ok) throw new Error(String(r.status));
      const next = { ...saved, direction: k, seen: true }; setSaved(next); save(next); dispatchEvent(new Event('mlam-brand-vote'));
      capture('brand_vote_cast', { direction: k });
      refresh(); loadNotes(); setStage('after');
      setTimeout(() => sheet.current?.scrollTo({ top: 0 }), 0);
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
  useEffect(() => { if (!open) return; const i = Math.max(0, DIRECTIONS.findIndex(d => d.key === saved?.direction)); setActive(i); setTimeout(() => go(i), 0); }, [open]);
  /* not voting is fine: swipe up (or scroll down) and the posters lift away to the page beneath */
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => { if (stage !== 'cards') return; const t = e.touches[0]!; swipe.current = { x: t.clientX, y: t.clientY }; };
  const onTouchMove = (e: React.TouchEvent) => { const s0 = swipe.current; if (!s0) return; const t = e.touches[0]!, dx = t.clientX - s0.x, dy = t.clientY - s0.y;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 12) { swipe.current = null; return; }
    if (dy < -56) { swipe.current = null; close(); } };
  const onWheel = (e: React.WheelEvent) => { if (stage === 'cards' && e.deltaY > 24 && Math.abs(e.deltaY) > Math.abs(e.deltaX)) close(); };
  /* on the thank-you sheet: swipe down at its top to go back to the posters, swipe up at its end to go on to the page */
  const sheetSwipe = useRef<{ y: number; top: boolean; end: boolean } | null>(null);
  const typing = () => { const a = document.activeElement; return !!a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA'); };
  const edges = () => { const el = sheet.current; if (!el) return { top: true, end: true }; return { top: el.scrollTop <= 1, end: el.scrollTop + el.clientHeight >= el.scrollHeight - 2 }; };
  const onSheetTouchStart = (e: React.TouchEvent) => { if (typing()) { sheetSwipe.current = null; return; } sheetSwipe.current = { y: e.touches[0]!.clientY, ...edges() }; };
  const onSheetTouchMove = (e: React.TouchEvent) => { const s0 = sheetSwipe.current; if (!s0) return; const dy = e.touches[0]!.clientY - s0.y;
    if (dy > 70 && s0.top) { sheetSwipe.current = null; setStage('cards'); }
    else if (dy < -70 && s0.end) { sheetSwipe.current = null; close(); } };
  const onSheetWheel = (e: React.WheelEvent) => { if (typing() || Math.abs(e.deltaY) < 24) return; const { top, end } = edges();
    if (e.deltaY < 0 && top) setStage('cards'); else if (e.deltaY > 0 && end) close(); };

  if (!open) return null;
  const voted = saved?.direction;
  return <div className={`bv${leaving ? ' bv-leave' : ''}${voted ? ' bv-voted' : ''}`} onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={() => { swipe.current = null; }} onWheel={onWheel} role="dialog" aria-modal="true" aria-label="Choose the direction of the Market Like a Mystic brand">
    <div className="bv-head">
      <p className="bv-word" aria-label="Market Like a Mystic">{WORD.split('').map((ch, i) => <span key={i} className={ARTIST_AT.includes(i) ? 'bv-a' : undefined} style={{ '--k': ARTIST_AT.indexOf(i) } as React.CSSProperties}>{ch === ' ' ? '\u00a0' : ch}</span>)}</p>
      <h2 className="bv-title">Choose your favorite.</h2>
      <p className="bv-sub">Three directions for the brand. Your choice is a vote for the one we take.</p>
    </div>
    <div className="bv-track" ref={track} onScroll={onScroll}>
      {DIRECTIONS.map((d, i) => {
        const pct = tally && total ? Math.round(((tally[d.key] || 0) / total) * 100) : 0;
        return <article key={d.key} className={`bv-card bv-${d.key}${voted && i === active ? ' bv-mine' : ''}${i === active ? ' bv-on' : ''}`} onClick={() => { if (i !== active) { setActive(i); go(i); } }} aria-label={d.name}>
          <div className="bv-poster"><img src={d.art} alt={d.alt} loading={i ? 'lazy' : 'eager'} decoding="async" draggable={false} /></div>
          <div className="bv-id">
            <p className="bv-name"><span className="bv-num">{d.numeral}</span>{d.name}</p>
            <p className="bv-mood">{d.mood}</p>
            <div className="bv-meta">
              <span className="bv-swatches" aria-label={'Palette: ' + d.palette.map(p => p[0]).join(', ')}>{d.palette.map(([n, c]) => <i key={n} title={n} style={{ background: c }} />)}</span>
              <span className="bv-type" style={{ fontFamily: d.typeFont }}>Aa <small>{d.type}</small></span>
            </div>
            {voted === d.key && <p className="bv-yours">Your vote <span aria-hidden="true">✓</span></p>}
            {voted && saved?.email && total >= SHOW_RESULTS_AT && <div className="bv-bar" aria-label={`${pct}% of votes`}><b style={{ width: pct + '%' }} /><span>{pct}%</span></div>}
          </div>
        </article>;
      })}
    </div>
    <div className="bv-dots" aria-hidden="true">{DIRECTIONS.map((d, i) => <button key={d.key} type="button" tabIndex={-1} className={i === active ? 'on' : ''} onClick={() => go(i)} />)}</div>
    <div className="bv-foot">
      {error && <p className="bv-err" role="alert">{error}</p>}
      {!voted && <button type="button" className="bv-pick" disabled={!!sending} onClick={() => vote(DIRECTIONS[active].key)}>{sending ? 'Casting your vote…' : <>Vote for {DIRECTIONS[active].name}</>}</button>}
      {voted && <>
        {voted === DIRECTIONS[active]!.key ? <p className="bv-thanks">This one has your vote.</p> : <button type="button" className="bv-pick" disabled={!!sending} onClick={() => vote(DIRECTIONS[active]!.key)}>{sending ? 'Changing your vote…' : 'Change my vote'}</button>}
        {stage === 'cards' && <button type="button" className="bv-skip" onClick={() => setStage('after')}>Results and comments</button>}</>}
      <button type="button" className="bv-up" onClick={close} aria-label="Go to the program"><span aria-hidden="true">⌃</span>Swipe up for the program</button>
    </div>
    {voted && afterSheet()}
  </div>;

  function afterSheet() {
    const mine = DIRECTIONS.find(d => d.key === voted)!;
    const show = !!saved?.email && total >= SHOW_RESULTS_AT;
    return <div className={`bv-after${stage === 'after' ? ' bv-after-on' : ''}`} ref={sheet} onTouchStart={onSheetTouchStart} onTouchMove={onSheetTouchMove} onTouchEnd={() => { sheetSwipe.current = null; }} onWheel={onSheetWheel} aria-hidden={stage !== 'after'} inert={stage !== 'after' || undefined}>
      <div className="bv-after-in">
        <div className="bv-cast">
          <img src={mine.art} alt="" />
          <div><p className="bv-cast-k">Your vote is in</p><p className="bv-cast-name">{mine.name}</p>
            <button type="button" className="bv-change" onClick={() => setStage('cards')}>Look again or change it</button></div>
        </div>

        {!saved?.email ? <form className="bv-quiet" noValidate onSubmit={e => { e.preventDefault(); sendEmail(); }}>
            <p>Curious which one wins? I’ll email you the result on {RESULTS_DATE}.</p>
            <div className="bv-row">
              <label className={`bv-field${emailErr ? ' bv-bad' : ''}`}><span className="sr-only">Email</span>
                <input type="email" inputMode="email" autoComplete="email" placeholder="Your email" value={email} onFocus={lift} onChange={e => { setEmail(e.target.value); setEmailErr(false); }} /></label>
              <button type="submit" className="bv-pick bv-post" onMouseDown={noBlur} disabled={busy === 'email'}>{busy === 'email' ? '…' : 'Tell me'}</button>
            </div>
            {emailErr && <p className="bv-hint">That email doesn’t look quite right.</p>}
          </form>
        : show ? <section className="bv-block">
            <h3>Where it stands</h3>
            <ul className="bv-results">{DIRECTIONS.map(d => { const pct = Math.round(((tally?.[d.key] || 0) / total) * 100); return <li key={d.key} className={d.key === voted ? 'bv-res-mine' : undefined}>
              <img src={d.art} alt="" /><div><p>{d.name}<b>{pct}%</b></p><div className="bv-bar"><b style={{ width: pct + '%' }} /></div></div></li>; })}</ul>
            <p className="bv-small">{total} votes so far. The final count goes to your inbox on {RESULTS_DATE}.</p>
          </section>
        : <p className="bv-quiet bv-quiet-done">Thank you. The result comes to your inbox on {RESULTS_DATE}.</p>}

        <section className="bv-voices">
          {notes.length > 0 && <><h3>What people are saying</h3>
          <ul className="bv-notes">{notes.map((n, i) => { const d = DIRECTIONS.find(x => x.key === n.direction); return <li key={i}>
            <p className="bv-note-head"><span className={`bv-chip bv-chip-${n.direction}`}>{d?.name}</span><b>{n.name || 'Someone'}</b><time>{ago(n.created_at)}</time></p>
            <p className="bv-note-body">{n.body}</p></li>; })}</ul></>}
          {saved?.commented && !noteOpen ? <p className="bv-small">Thanks for adding your voice. <button type="button" className="bv-change" onClick={() => setNoteOpen(true)}>Change it</button></p>
          : !noteOpen ? <button type="button" className="bv-change bv-add" onClick={() => setNoteOpen(true)}>+ Add a thought, if you like</button>
          : <form className="bv-form" noValidate onSubmit={e => { e.preventDefault(); sendNote(); }}>
            <label className={`bv-field bv-area${bodyErr ? ' bv-bad' : ''}`}><span className="sr-only">Your thought</span>
              <textarea rows={3} maxLength={400} placeholder="Anything at all" value={body} onFocus={lift} onChange={e => { setBody(e.target.value); setBodyErr(false); }} /></label>
            {bodyErr && <p className="bv-hint">Write a few words first.</p>}
            <div className="bv-row">
              <label className="bv-field"><span className="sr-only">Your first name (optional)</span>
                <input type="text" autoComplete="given-name" maxLength={40} placeholder="First name (optional)" value={name} onFocus={lift} onChange={e => setName(e.target.value)} /></label>
              <button type="submit" className="bv-pick bv-post" onMouseDown={noBlur} disabled={busy === 'note'}>{busy === 'note' ? 'Posting…' : 'Post'}</button>
            </div>
          </form>}
        </section>

        {error && <p className="bv-err" role="alert">{error}</p>}
        <div className="bv-after-foot"><button type="button" className="bv-enter" onMouseDown={noBlur} onClick={close}>See the program <span aria-hidden="true">→</span></button></div>
      </div>
    </div>;
  }
}
