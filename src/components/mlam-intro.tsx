import { useEffect, useRef, useState, type PointerEvent as RPE } from 'react';
import { Button } from '@/components/ui/button';
import { FIVES_BOUNCE, FIVES_FRICTION, FIVES_SETTLE, FIVES_DOOR, FIVES_SIDES, FIVES_START, fivesDeal, fivesOperator, fivesOutcome, fivesProgress, fivesPull, fivesReturn, fivesShape, fivesWall, type FivesOperator } from '@/lib/mlam-fives';

const fivesEase = (t: number) => 1 - Math.pow(1 - t, 3) + Math.sin(t * Math.PI) * .08;
const DOOR_QUIPS = ['Oui?', 'Ooh là là', 'Pardon!', 'Bonjour!', 'Merci!'];
const CUES: Record<FivesOperator, string> = { '+': 'Add two numbers into the biggest multiple of 5', '×': 'Multiply two numbers into the biggest multiple of 5', '−': 'Subtract two numbers into a multiple of 5', '÷': 'Divide two numbers into a multiple of 5' };
type Result = { a: number; b: number; value: number; win: boolean; points: number } | { miss: true };

/** Calm loading screen with Fives: create multiples of 5 with two edge hits. */
export function MlamIntro() {
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false);
  const [cue, setCue] = useState(false);
  const [progress, setProgress] = useState(.04);
  const [game, setGame] = useState(false);
  const [hint, setHint] = useState(false);
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);
  const [score, setScore] = useState(0);
  const [operator, setOperator] = useState<FivesOperator>('+');
  const [turn, setTurn] = useState(0);
  const [nums, setNums] = useState(FIVES_START);
  const [hits, setHits] = useState<number[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const [quip, setQuip] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const puck = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const door = useRef<HTMLButtonElement>(null);
  const numsRef = useRef(nums); numsRef.current = nums;
  const loadedRef = useRef(false);
  const viewport = useRef({ w: 0, h: 0 });
  const hintShown = useRef(false);
  const opEl = useRef<HTMLElement>(null);
  useEffect(() => { if (turn && !matchMedia('(prefers-reduced-motion: reduce)').matches) opEl.current?.animate([{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 380, easing: 'ease' }); }, [turn]);
  const cueTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hintTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const s = useRef({ x: 0, y: 0, vx: 0, vy: 0, phase: 'idle' as 'idle' | 'drag' | 'fly' | 'return' | 'fade', px: 0, py: 0, power: 0, hits: [] as number[], since: 0, rx: 0, ry: 0, ox: 0, oy: 0, walls: {} as Record<number, number>, gameAt: 0, winAt: 0, doorAt: 0, dragged: false, quips: 0, turn: 0, operator: '+' as FivesOperator, changeAt: 0, oldNums: FIVES_START, homeAt: 0, scored: false });
  const showHint = () => {
    if (hintShown.current || s.current.dragged) return;
    hintShown.current = true; setHint(true);
    hintTimer.current = setTimeout(() => setHint(false), 2600);
  };

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden';
    setReady(true);
    const done = () => { loadedRef.current = true; setLoaded(true); setProgress(1); if (!s.current.gameAt) setOpening(true); };
    let ready: ReturnType<typeof setTimeout> | undefined;
    if (document.readyState === 'complete') ready = setTimeout(done, 300); else addEventListener('load', done, { once: true });
    const cap = setTimeout(done, 9000);
    const creep = setInterval(() => setProgress(p => fivesProgress(p, loadedRef.current)), 140);
    const nudge = setTimeout(showHint, 7000);
    return () => { removeEventListener('load', done); clearTimeout(ready); clearTimeout(cap); clearInterval(creep); clearTimeout(nudge); if (hintTimer.current) clearTimeout(hintTimer.current); document.documentElement.style.overflow = ''; };
  }, []);
  useEffect(() => {
    if (!opening) return;
    document.documentElement.style.overflow = '';
    const t = setTimeout(() => setGone(true), 700);
    return () => clearTimeout(t);
  }, [opening]);

  const geometry = () => {
    // Room for the equation above and the Entrée doorway below; the ring takes the rest.
    const { w, h } = viewport.current, top = h <= 600 ? 140 : 150, bottom = 116;
    const cy = top + (h - top - bottom) / 2;
    const R = Math.max(60, Math.min(w * .42, (h - top - bottom) / 2 - 18, 340));
    return { w, h, cx: w / 2, cy, R, shape: fivesShape(FIVES_SIDES, R), r: w <= 700 ? 16 : 24 };
  };

  const bumpDoor = () => {
    const b = s.current;
    setQuip(DOOR_QUIPS[b.quips++ % DOOR_QUIPS.length] ?? 'Oui?');
    setTimeout(() => setQuip(null), 1100);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) door.current?.animate([
      { transform: 'scale(1)' }, { transform: 'rotate(4deg) scale(1.12)' }, { transform: 'rotate(-3deg) scale(1.04)' }, { transform: 'scale(1)' },
    ], { duration: 460, easing: 'cubic-bezier(.3,1.6,.5,1)' });
  };
  const finishRound = (now: number) => {
    const b = s.current;
    b.phase = 'return'; b.since = now; b.rx = b.x; b.ry = b.y;
  };

  useEffect(() => {
    if (gone) return;
    const el = canvas.current, ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    let raf = 0, last = performance.now();
    const styles = getComputedStyle(el);
    const token = (name: string) => styles.getPropertyValue(name).trim();
    const hues = [token('--fives-pink'), token('--fives-violet')];
    const ink = token('--fives-ink'), line = token('--fives-line'), light = token('--fives-light'), win = token('--fives-green');
    const fit = () => {
      viewport.current = { w: root.current?.clientWidth ?? innerWidth, h: root.current?.clientHeight ?? innerHeight };
      const g = geometry(), dpr = Math.min(2, devicePixelRatio);
      el.width = g.w * dpr; el.height = g.h * dpr;
      root.current?.style.setProperty('--cy', `${g.cy}px`);
      root.current?.style.setProperty('--puck', `${g.r * 2}px`);
      root.current?.style.setProperty('--floor', `${g.cy + g.R * Math.cos(Math.PI / FIVES_SIDES)}px`);
      root.current?.style.setProperty('--ring-top', `${g.cy - g.R}px`);
      root.current?.style.setProperty('--flash-y', `${g.cy - g.R * .38}px`);
      root.current?.style.setProperty('--flash-fly', `${(g.h <= 600 ? 64 : 70) - (g.cy - g.R * .38)}px`);
    };
    fit(); addEventListener('resize', fit);
    const tick = (now: number) => {
      const dt = Math.min(32, now - last) / 16.67; last = now;
      const g = geometry(), b = s.current, dpr = el.width / g.w;
      if (b.phase === 'fly') {
        for (let i = 0; i < 3; i++) {
          b.x += b.vx * dt / 3; b.y += b.vy * dt / 3;
          const hit = fivesWall(b, g.shape, g.r);
          if (!hit) continue;
          b.x = hit.x; b.y = hit.y; b.vx = hit.vx * FIVES_BOUNCE; b.vy = hit.vy * FIVES_BOUNCE;
          b.walls[hit.side] = now; navigator.vibrate?.(6);
          if (hit.side === FIVES_DOOR) { b.doorAt = now; bumpDoor(); }
          if (b.scored) continue;
          b.hits.push(hit.side);
          setHits(b.hits.map(k => numsRef.current[k] ?? 0));
          if (b.hits.length === 2) {
            const a = numsRef.current[b.hits[0] ?? 0] ?? 0, c = numsRef.current[b.hits[1] ?? 0] ?? 0;
            const out = fivesOutcome(a, c, b.operator);
            setResult({ a, b: c, ...out });
            if (out.win) { setScore(v => v + out.points); b.winAt = now; }
            b.scored = true; setCue(false);
          }
        }
        // Gentle rolling friction so the puck eases to a stop instead of gliding forever.
        // Once scored, the puck keeps its natural path and simply settles, then fades home.
        const drag = Math.pow(b.scored ? FIVES_SETTLE : FIVES_FRICTION, dt); b.vx *= drag; b.vy *= drag;
        if (Math.hypot(b.vx, b.vy) < .6 || now - b.since > 9000) { if (!b.scored) setResult(r => r ?? { miss: true }); setCue(false); b.phase = 'fade'; b.since = now; }
      }
      let alpha = 1, scale = 1;
      if (b.phase === 'fade') {
        const t = now - b.since;
        if (t >= 420 && (b.x || b.y)) { b.x = b.y = 0; b.homeAt = now; }
        alpha = t < 420 ? 1 - Math.pow(t / 420, 2) : Math.min(1, (t - 520) / 520);
        if (alpha < 0) alpha = 0;
        scale = t < 420 ? 1 - t / 420 * .25 : .6 + .4 * fivesEase(Math.min(1, (t - 520) / 520));
        if (t >= 1040) b.phase = 'idle';
      }
      if (b.phase === 'return') {
        const t = Math.min(1, (now - b.since) / 1050), remaining = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 - t : fivesReturn(t);
        b.x = b.rx * remaining; b.y = b.ry * remaining;
        if (t >= .22 && !b.homeAt) b.homeAt = now;
        if (t === 1) { b.phase = 'idle'; b.x = b.y = 0; }
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, g.w, g.h);
      const reveal = b.gameAt ? Math.min(1, (now - b.gameAt) / 700) : 0;
      if (reveal > 0) {
        ctx.save(); ctx.translate(g.cx, g.cy); ctx.globalAlpha = reveal;
        if (b.homeAt && now - b.homeAt < 850) {
          const t = (now - b.homeAt) / 850;
          ctx.strokeStyle = line; ctx.lineWidth = 1.5; ctx.globalAlpha = Math.sin(t * Math.PI) * .7;
          ctx.beginPath(); ctx.arc(0, 0, g.r + 8 + t * 6, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = reveal;
        }
        if (b.winAt && now - b.winAt < 1200) {
          const t = (now - b.winAt) / 1200;
          ctx.strokeStyle = win; ctx.globalAlpha = (1 - t) * .7; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(0, 0, g.R * (.2 + t), 0, 7); ctx.stroke(); ctx.globalAlpha = reveal;
        }
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        g.shape.forEach((p, k) => {
          const q = g.shape[(k + 1) % FIVES_SIDES] ?? p;
          const order = b.hits.indexOf(k), color = order < 0 ? null : hues[order] ?? ink;
          const elapsed = b.walls[k] ? now - (b.walls[k] ?? 0) : 1000;
          const wallT = Math.max(0, 1 - elapsed / 650);
          // Bend the actual edge with fixed endpoints, then let its tension settle.
          const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2, len = Math.hypot(mx, my) || 1;
          const bend = elapsed < 650 ? Math.sin(elapsed / 650 * Math.PI * 2.5) * Math.exp(-elapsed / 190) * 24 : 0;
          const isDoor = k === FIVES_DOOR, doorGlow = isDoor && b.doorAt ? Math.max(0, 1 - (now - b.doorAt) / 600) : 0;
          ctx.setLineDash([]);
          ctx.strokeStyle = color ?? (doorGlow > 0 ? ink : line);
          ctx.lineWidth = color ? 2.5 : 1.5;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.quadraticCurveTo(mx + mx / len * bend, my + my / len * bend, q.x, q.y); ctx.stroke();
          ctx.setLineDash([]);
          const dealT = Math.max(0, Math.min(1, (now - b.changeAt - k * 18) / 300));
          const changing = b.changeAt > 0 && dealT < 1;
          const flip = changing && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 - Math.sin(dealT * Math.PI) * .35 : 1;
          const rad = Math.max(16, g.R * .085) * (1 + Math.sin(wallT * Math.PI) * .16) * flip;
          const nx = mx + mx / len * bend / 2, ny = my + my / len * bend / 2;
          ctx.fillStyle = color ?? light; ctx.beginPath(); ctx.arc(nx, ny, rad, 0, 7); ctx.fill();
          ctx.strokeStyle = color ?? line; ctx.lineWidth = 1.5; ctx.stroke();
          ctx.fillStyle = color ? light : ink;
          ctx.font = `600 ${Math.round(rad * 1.15)}px 'Cormorant Infant', Georgia, serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(String((changing && dealT < .5 ? b.oldNums[k] : numsRef.current[k]) ?? 0), nx, ny + 1);
        });
        if (b.phase === 'drag' && b.power > .05) {
          // A string from the puck back to an anchor pinned at the center, like a slingshot.
          const len = Math.hypot(b.x, b.y) || 1, sag = Math.min(14, len * .06) * (1 - b.power);
          ctx.strokeStyle = ink; ctx.lineWidth = 1.25; ctx.globalAlpha = reveal * (.3 + b.power * .35);
          ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.quadraticCurveTo(b.x / 2 - b.y / len * sag, b.y / 2 + Math.abs(b.x / len) * sag, 0, 0); ctx.stroke();
          ctx.fillStyle = ink; ctx.globalAlpha = reveal * .55; ctx.beginPath(); ctx.arc(0, 0, 3, 0, 7); ctx.fill();
          ctx.globalAlpha = reveal;
        }
        ctx.restore();
      }
      if (puck.current) { puck.current.style.translate = `${b.x}px ${b.y}px`; puck.current.style.opacity = alpha < 1 ? String(alpha) : ''; puck.current.style.scale = scale < 1 ? String(scale) : ''; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', fit); };
  }, [gone]);

  const down = (e: RPE) => {
    const b = s.current;
    if (opening) return;
    // The puck can be caught at any moment, even mid-flight, and pulled from where it is.
    b.ox = b.x; b.oy = b.y;
    b.hits = []; b.walls = {}; b.homeAt = 0; b.scored = false; setHits([]); setResult(null); setCue(true);
    b.operator = fivesOperator(b.turn++); setOperator(b.operator); setTurn(b.turn);
    b.oldNums = numsRef.current; b.changeAt = performance.now();
    const next = fivesDeal(Math.random, b.operator); numsRef.current = next; setNums(next);
    b.phase = 'drag'; b.px = e.clientX; b.py = e.clientY; b.power = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
    setHint(false);
    if (!b.gameAt) { b.gameAt = performance.now(); setGame(true); }
    if (cueTimer.current) clearTimeout(cueTimer.current);
    cueTimer.current = setTimeout(() => setCue(false), 1600);
  };
  const move = (e: RPE) => {
    const b = s.current; if (b.phase !== 'drag') return;
    const g = geometry();
    const p = fivesPull(b.ox + e.clientX - b.px, b.oy + e.clientY - b.py, g.R * Math.cos(Math.PI / FIVES_SIDES) - g.r - 6);
    b.x = p.x; b.y = p.y; b.vx = p.vx; b.vy = p.vy; b.power = p.power;
  };
  const up = () => {
    const b = s.current; if (b.phase !== 'drag') return;
    if (b.power < .12) { finishRound(performance.now()); setCue(false); showHint(); return; }
    b.dragged = true; b.phase = 'fly'; b.since = performance.now(); b.hits = [];
    setHits([]); setResult(null);
  };
  const cancel = () => { setCue(false); const b = s.current; b.phase = 'return'; b.since = performance.now(); b.rx = b.x; b.ry = b.y; };

  if (gone) return null;
  return <div ref={root} className="mlam-fives" data-game={game || undefined} data-loaded={loaded || undefined} data-ready={ready || undefined} data-open={opening || undefined} data-hint={hint || undefined} aria-label="Market like a Mystic loading screen">
    <canvas ref={canvas} className="mlam-fives-board" aria-hidden />
    {game && <div className="mlam-fives-top">
      <header className="mlam-fives-hud"><p className="mlam-fives-title">Fives</p><p className="mlam-fives-score"><b>{score.toLocaleString()}</b> pts</p></header>
      <p className="mlam-fives-eq" aria-live="polite" data-win={(result && !('miss' in result) && result.win) || undefined}>
        <span className="mlam-fives-slot" data-on={hits[0] !== undefined || undefined}>{hits[0] ?? '·'}</span><i ref={opEl} className="mlam-fives-operator">{operator}</i>
        <span className="mlam-fives-slot" data-on={hits[1] !== undefined || undefined} data-second>{hits[1] ?? '·'}</span><i>=</i>
        <strong key={result ? turn : 'empty'} data-landing={result && !('miss' in result) || undefined}>{result && !('miss' in result) ? Number(result.value.toFixed(2)) : '?'}</strong>
      </p>
      <p className="mlam-fives-rule" data-result={result ? ('miss' in result ? 'miss' : result.win ? 'win' : 'lose') : undefined}>{!result ? null : 'miss' in result ? <span>Try again</span> : result.win ? <span>Beautiful. +{result.points}</span> : <span>Try again</span>}</p>
    </div>}
    {!game && !loaded && <p className="mlam-fives-wait">While you wait…
      <svg viewBox="0 0 80 60" aria-hidden><path d="M58 4 C 74 22, 64 44, 30 52" /><path d="M42 43 L 29 52 L 43 58" /></svg></p>}
    {game && <div className="mlam-fives-cue" data-on={cue || undefined} aria-hidden><b key={turn}>{operator}</b><span>{CUES[operator]}</span></div>}
    {result && !('miss' in result) && <b key={`flash-${turn}`} className="mlam-fives-flash" data-win={result.win || undefined} aria-hidden>{Number(result.value.toFixed(2))}</b>}
    <div ref={puck} className="mlam-fives-puck" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={cancel} role="button" aria-label="Drag and release to play Fives"></div>
    <div className="mlam-fives-ghost" aria-hidden><i /><span>pull back &amp; let go</span></div>
    <div className="mlam-fives-foot">
      <span className="mlam-fives-doorway" data-visible={game || undefined}>
        <Button ref={door} type="button" className="mlam-fives-door" disabled={!game} onClick={() => setOpening(true)}>Market Like a Mystic</Button>
        {quip && <b className="mlam-fives-quip" aria-hidden>{quip}</b>}
      </span>
      {!loaded && <div className="mlam-fives-loading">
        <p className="mlam-fives-status" role="status">Preparing your experience</p>
        <span className="mlam-fives-bar" aria-hidden><i style={{ transform: `scaleX(${progress})` }} /></span>
      </div>}
    </div>
  </div>;
}
