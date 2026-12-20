import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Pause, Play, ArrowDown } from 'lucide-react';

// Play and pause icons stacked, crossfading (never an abrupt swap).
function PlayPause({ playing, size }: { playing: boolean; size: number }) {
  return <span className="mlam-pp" data-playing={playing || undefined} aria-hidden="true"><Play size={size} className="mlam-pp-play" /><Pause size={size} className="mlam-pp-pause" /></span>;
}
import { createPortal } from 'react-dom';
import { Button } from '@/components/ui/button';
import { fitLyric, touchesLyric } from '@/lib/mlam-lyric-layout';
import { MLAM_PLAYER_IDLE_MS, MLAM_MUSIC_FADE_SECONDS, musicFadeValue, slideshowPlayback, type MusicFade, type SlideshowPlayback } from '@/lib/mlam-player';
import { activeLyric, brandLyricWord, lyricSlot, MLAM_LYRICS } from '@/lib/mlam-lyrics';
/** Song time (s) where the full beat comes in; word motion starts here. */
const MLAM_GROOVE_START = 14.2;
import { MLAM_PALETTE, lyricColors, programColors, programNoteColors } from '@/lib/mlam-palette';
import trackUrl from '@/assets/audio/market-like-a-mystic-take2.m4a?url'; // take 2 (1:13); lyrics timed to it in mlam-lyrics.ts

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/** Beat-reactive player: embedded in the opening document, then a floating mini player after scroll. */
export function MlamTrack({ textColor, background, font, designStarted, toolbarEngaged, slideshowActive }: { textColor: string; background: string; font: string; designStarted: boolean; toolbarEngaged: boolean; slideshowActive: boolean }) {
  const audio = useRef<HTMLAudioElement>(null);
  const slideshow = useRef<SlideshowPlayback>({ active: false, resume: false });
  const root = useRef<HTMLDivElement>(null);
  const miniRoot = useRef<HTMLDivElement>(null);
  const graph = useRef<{ ctx: AudioContext; analyser: AnalyserNode; gain: GainNode } | null>(null);
  const musicFade = useRef<MusicFade | null>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [mini, setMini] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(73);
  const [mounted, setMounted] = useState(false);
  const [playHintReady, setPlayHintReady] = useState(false);
  const [designHintReady, setDesignHintReady] = useState(false);
  const [playerEngaged, setPlayerEngaged] = useState(false);
  const [active, setActive] = useState(true);
  useEffect(() => {
    const sync = () => setActive(!document.hidden);
    document.addEventListener('visibilitychange', sync);
    return () => { document.removeEventListener('visibilitychange', sync); const current = graph.current; graph.current = null; if (current) void current.ctx.close().catch(() => undefined); };
  }, []);
  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    const el = audio.current;
    if (!el) return;
    const next = slideshowPlayback(slideshow.current, slideshowActive, !el.paused);
    slideshow.current = next.state;
    let cancelled = false;
    let pauseTimer = 0;
    const fadeTo = (to: number) => {
      const current = graph.current;
      if (!current) return;
      const now = current.ctx.currentTime;
      const from = musicFade.current ? musicFadeValue(musicFade.current, now) : current.gain.gain.value;
      musicFade.current = { from, to, start: now };
      current.gain.gain.cancelScheduledValues(now);
      current.gain.gain.setValueAtTime(from, now);
      current.gain.gain.linearRampToValueAtTime(to, now + MLAM_MUSIC_FADE_SECONDS);
    };
    if (next.action === 'pause') {
      fadeTo(0);
      pauseTimer = window.setTimeout(() => { if (slideshow.current.active) el.pause(); }, MLAM_MUSIC_FADE_SECONDS * 1000);
    }
    if (next.action === 'play') {
      void (async () => {
        await graph.current?.ctx.resume();
        if (cancelled) return;
        await el.play();
        if (!cancelled && !slideshow.current.active) fadeTo(1);
      })().catch(() => setPlaying(false));
    }
    return () => { cancelled = true; window.clearTimeout(pauseTimer); };
  }, [slideshowActive]);
  useEffect(() => {
    if (!designStarted || started) { setPlayHintReady(false); return; }
    const timer = window.setTimeout(() => setPlayHintReady(true), 400);
    return () => window.clearTimeout(timer);
  }, [designStarted, started]);
  // Give the page a beat to breathe before the design cue asks for attention.
  useEffect(() => {
    if (!started) { setDesignHintReady(false); return; }
    const timer = window.setTimeout(() => setDesignHintReady(true), 1500);
    return () => window.clearTimeout(timer);
  }, [started]);
  const combinations = useRef<ReturnType<typeof lyricColors>>([]);
  const applyColors = (cue: number) => {
    const copy = root.current?.closest('.mlam-document')?.querySelector<HTMLElement>('.mlam-document-copy');
    const pairs = combinations.current;
    const pair = pairs[Math.max(0, cue) % pairs.length];
    if (!copy || !pair) return;
    copy.style.setProperty('--lyric-ink', pair.ink);
    copy.style.setProperty('--lyric-paper', pair.paper);
    const card = document.querySelector<HTMLElement>('.mlam-program-frame');
    card?.style.setProperty('--lyric-ink', pair.ink);
    card?.style.setProperty('--lyric-paper', pair.paper);
  };
  useEffect(() => {
    const documentEl = root.current?.closest('.mlam-document');
    if (!documentEl) return;
    const probe = document.createElement('span');
    documentEl.append(probe);
    const canvas = document.createElement('canvas'); canvas.width = canvas.height = 1;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) { probe.remove(); return; }
    const resolve = (token: string) => {
      probe.style.color = token;
      ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = getComputedStyle(probe).color; ctx.fillRect(0, 0, 1, 1);
      return { token, rgb: Array.from(ctx.getImageData(0, 0, 1, 1).data).slice(0, 3) };
    };
    const palette = MLAM_PALETTE.map(color => resolve(color.token));
    const cardColors = programColors(palette, resolve('var(--mlam-blush)'), resolve(background), resolve(textColor));
    const card = document.querySelector<HTMLElement>('.mlam-program-frame');
    card?.style.setProperty('--card-paper', cardColors.paper);
    card?.style.setProperty('--card-ink', cardColors.ink);
    const paper = palette.find(color => color.token === cardColors.paper);
    if (paper) { const note = programNoteColors(palette, paper); card?.style.setProperty('--note-paper', note.paper); card?.style.setProperty('--note-ink', note.ink); }

    probe.remove(); combinations.current = lyricColors(palette, textColor, background);
    applyColors(activeLyric(audio.current?.currentTime ?? 0));
  }, [textColor, background]);

  useEffect(() => {
    let frame = 0;
    let idle = 0;
    let settle = 0;
    const measure = () => { const embed = root.current?.querySelector('.mlam-track-embed'); setMini(window.scrollY > 0 && !!embed && Number(getComputedStyle(embed).opacity) < 0.04); };
    const onScroll = () => {
      setScrolling(true); window.clearTimeout(idle);
      idle = window.setTimeout(() => setScrolling(false), MLAM_PLAYER_IDLE_MS);
      window.clearTimeout(settle); settle = window.setTimeout(measure, 450);
      cancelAnimationFrame(frame); frame = requestAnimationFrame(() => { frame = requestAnimationFrame(measure); });
    };
    measure(); window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', measure);
    return () => { cancelAnimationFrame(frame); window.clearTimeout(idle); window.clearTimeout(settle); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', measure); };
  }, []);

  useEffect(() => {
    if (!playing || !active || !graph.current) return;
    const { analyser } = graph.current;
    const data = new Uint8Array(analyser.frequencyBinCount);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const copy = document.querySelector<HTMLElement>('.mlam-document-copy');
    const overlay = copy?.querySelector<HTMLElement>('.mlam-lyric');
    const heartCopy = document.querySelector<HTMLElement>('.mlam-heart-copy');
    const brandWords = Array.from(document.querySelectorAll<HTMLElement>('[data-brand-word]'));
    const scene = root.current?.closest('.mlam-stage') as HTMLElement | null;
    let sceneVisible = true;
    const visible = new IntersectionObserver(([entry]) => {
      sceneVisible = Boolean(entry?.isIntersecting);
      if (!sceneVisible) { scene?.style.setProperty('--beat', '0'); show(-1); }
      else layoutPending = true;
    });
    if (scene) visible.observe(scene);
    const slots = Array.from(document.querySelectorAll<HTMLElement>('.mlam-slot'));
    const el = audio.current;
    // ?sync=-100 shows each word 100 ms earlier, ?sync=100 later: for tuning lyric timing by eye.
    const lyricNudge = (() => { try { const v = Number(new URLSearchParams(location.search).get('sync')); return Number.isFinite(v) ? Math.max(-500, Math.min(500, v)) / 1000 : 0; } catch { return 0; } })();
    let latency = -1, prevBass = -1, kick = 0, kickRef = .02, frame = 0, avg = 0.2, slow = -1, warmFrom = 0, last = 0, level = 0, shown = -2, heartBeat = 0, lastHeartBeat = 0;
    let heartTimer = 0;
    let paintedAt = 0;
    let layoutPending = true;
    let metricsPending = true;
    const glyphs = Array.from(copy?.querySelectorAll<HTMLElement>('.mlam-glyph') ?? []);
    let geometry: { element: HTMLElement; left: number; right: number; top: number; bottom: number }[] = [];
    let slotGeometry: { left: number; top: number }[] = [];
    let min = 0, max = 0;
    const measure = () => {
      if (!copy) return;
      const bounds = copy.getBoundingClientRect(), style = getComputedStyle(copy);
      min = parseFloat(style.paddingLeft); max = copy.clientWidth - parseFloat(style.paddingRight);
      slotGeometry = slots.map(slot => { const r = slot.getClientRects()[0]; return { left: (r?.left ?? bounds.left) - bounds.left, top: (r?.top ?? bounds.top) - bounds.top }; });
      geometry = glyphs.map(element => { const r = element.getBoundingClientRect(); return { element, left: r.left - bounds.left, right: r.right - bounds.left, top: r.top - bounds.top, bottom: r.bottom - bounds.top }; });
      metricsPending = false;
    };
    const place = () => {
      const slot = shown >= 0 ? slots[lyricSlot(shown)] : undefined;
      if (!copy || !overlay || !slot) return;
      if (metricsPending) measure();
      const rect = slotGeometry[lyricSlot(shown)];
      if (!rect) return;
      const width = overlay.offsetWidth;
      const fitted = fitLyric(rect.left, width, min, max);
      overlay.style.left = `${fitted.left}px`;
      overlay.style.top = `${rect.top}px`;
      overlay.style.transform = `scale(${fitted.scale})`;
      const lyric = { left: fitted.left - 1, right: fitted.left + width * fitted.scale + 1, top: rect.top, bottom: rect.top + overlay.offsetHeight * fitted.scale };
      geometry.forEach(glyph => glyph.element.toggleAttribute('data-covered', touchesLyric(glyph, lyric)));
    };
    const resize = new ResizeObserver(() => { metricsPending = true; layoutPending = true; });
    if (copy) resize.observe(copy);
    const relayout = () => { metricsPending = true; layoutPending = true; };
    window.addEventListener('mlam-relayout', relayout);
    void document.fonts.ready.then(relayout);
    const show = (cue: number) => {
      if (cue === shown) return; shown = cue;
      copy?.toggleAttribute('data-singing', cue >= 0 && sceneVisible);
      slots.forEach(s => { delete s.dataset['active']; });
      glyphs.forEach(glyph => glyph.removeAttribute('data-covered'));
      const slot = cue >= 0 ? slots[lyricSlot(cue)] : undefined;
      const lyric = MLAM_LYRICS[cue];
      const brand = brandLyricWord(cue);
      brandWords.forEach(word => word.toggleAttribute('data-sung', Boolean(brand && word.dataset['brandWord'] === brand)));
      if (sceneVisible && slot && lyric && overlay) { applyColors(cue); overlay.textContent = lyric[2]; slot.dataset['active'] = ''; layoutPending = true; }
    };
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - paintedAt < 33) return;
      paintedAt = now;
      if (el) {
        // The media clock runs ahead of the sound you hear by the output latency (speakers, Bluetooth).
        // Use the browser's reported latency, smoothed, so the lyrics don't shift from one page load to the next.
        const ctx = graph.current?.ctx;
        const reported = Math.min(.3, Math.max(0, (ctx?.baseLatency ?? 0) + (ctx?.outputLatency ?? 0)));
        latency = latency < 0 ? reported : latency * .95 + reported * .05;
        show(activeLyric(Math.max(0, el.currentTime - latency - lyricNudge)));
      }
      if (sceneVisible && layoutPending) { place(); layoutPending = false; }
      analyser.getByteFrequencyData(data);
      let bass = 0; for (let i = 1; i < 10; i++) bass += data[i] ?? 0; bass /= 9 * 255;
      // Word shakes compare each beat with a ~2 s average of the song itself. It restarts with playback and
      // warms up for 1.5 s, so the first beats don't all look huge and the shakes stay even through the song.
      if (!el || el.paused) slow = -1;
      else {
        if (slow < 0) { slow = bass; avg = bass; warmFrom = now; }
        const k = now - warmFrom < 1500 ? .12 : .015;
        slow = slow * (1 - k) + bass * k;
      }
      // Kick: a sudden jump in bass, measured against recent strong hits. Snaps to 1, falls away in ~150 ms.
      const flux = prevBass < 0 || !el || el.paused ? 0 : Math.max(0, bass - prevBass);
      prevBass = el && !el.paused ? bass : -1;
      kickRef = Math.max(kickRef * .995, flux);
      kick = Math.max(flux > kickRef * .35 ? Math.min(1, flux / (kickRef * .6)) : 0, kick * .72);
      // The intro is atmospheric: keep the words calm, then let the bounce fade in as the full beat drops (~15 s).
      const songTime = el?.currentTime ?? 0;
      const groove = Math.min(1, Math.max(0, (songTime - MLAM_GROOVE_START) / 1.5));
      if (sceneVisible) scene?.style.setProperty('--kick', (kick * groove).toFixed(3));
      avg = avg * 0.96 + bass * 0.04;
      level = Math.max(bass > avg ? (bass - avg) * 4 : 0, level * 0.86);
      const beat = Math.min(1, level * 1.08).toFixed(2);
      if (sceneVisible) scene?.style.setProperty('--beat', beat);
      miniRoot.current?.style.setProperty('--beat', beat);
      if (sceneVisible && !reduce && bass > avg * 1.04 && bass > .06 && now - lastHeartBeat > 400) {
        lastHeartBeat = now; heartBeat++;
        if (heartBeat % 4 === 0 || bass > avg * 1.3) {
          heartCopy?.setAttribute('data-beat-glitch', String(heartBeat % 3));
          scene?.style.setProperty('--heart-burst', '.65');
          window.clearTimeout(heartTimer);
          heartTimer = window.setTimeout(() => { heartCopy?.removeAttribute('data-beat-glitch'); scene?.style.setProperty('--heart-burst', '0'); }, 110);
        }
      }
      const bands = [2, 6, 14, 30, 60, 110];
      bands.forEach((b, i) => miniRoot.current?.style.setProperty(`--b${i}`, ((data[b] ?? 0) / 255).toFixed(3)));
      if (sceneVisible) bands.forEach((b, i) => root.current?.style.setProperty(`--b${i}`, ((data[b] ?? 0) / 255).toFixed(3)));
      if (sceneVisible && !reduce && copy && slow >= 0 && now - warmFrom > 1500 && groove >= 1 && bass > slow * 1.1 && bass > 0.18 && now - last > 220) {
        last = now; copy.dataset['glitch'] = String(Math.floor(Math.random() * 3));
        window.setTimeout(() => { delete copy.dataset['glitch']; }, 120);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => { window.removeEventListener('mlam-relayout', relayout); cancelAnimationFrame(frame); window.clearTimeout(heartTimer); heartCopy?.removeAttribute('data-beat-glitch'); scene?.style.setProperty('--heart-burst', '0'); resize.disconnect(); visible.disconnect(); scene?.style.setProperty('--beat', '0'); scene?.style.setProperty('--kick', '0'); miniRoot.current?.style.setProperty('--beat', '0'); if (copy) delete copy.dataset['glitch']; show(-1); };
  }, [playing, active]);

  const toggle = async () => {
    const el = audio.current; if (!el) return;
    if (!graph.current) {
      try {
        const ctx = new AudioContext(); const analyser = ctx.createAnalyser(); analyser.fftSize = 512; analyser.smoothingTimeConstant = 0.4;
        const gain = ctx.createGain();
        ctx.createMediaElementSource(el).connect(analyser); analyser.connect(gain); gain.connect(ctx.destination); graph.current = { ctx, analyser, gain };
      } catch { /* playback still works without visuals */ }
    }
    try { if (el.paused) {
      const current = graph.current;
      if (current) { current.gain.gain.cancelScheduledValues(current.ctx.currentTime); current.gain.gain.setValueAtTime(1, current.ctx.currentTime); musicFade.current = null; }
      await current?.ctx.resume(); await el.play(); setStarted(true);
    } else el.pause(); } catch { setPlaying(false); }
  };
  const seek = (v: number) => { if (audio.current) audio.current.currentTime = v; };
  const state = playing ? 'Pause' : 'Play';
  // The mini player lives in the header bar (MlamBar): it takes over the bar's left side once the song has started and the big player has scrolled away.
  const miniVisible = !slideshowActive && mini && started;
  useEffect(() => {
    const detail = { show: miniVisible, playing };
    (window as unknown as { __mlamPlayer?: typeof detail }).__mlamPlayer = detail;
    window.dispatchEvent(new CustomEvent('mlam-player', { detail }));
  }, [miniVisible, playing]);
  const miniPlayer = <div ref={miniRoot} className="mlam-track-mini" data-visible={miniVisible} aria-hidden={!miniVisible} inert={!miniVisible} onPointerEnter={event => { if (event.pointerType === 'mouse') setInteracting(true); }} onPointerLeave={() => setInteracting(false)} onFocusCapture={event => { if (event.target.matches(':focus-visible')) setInteracting(true); }} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }} style={{ '--doc-font': font, '--doc-bg': background, '--doc-color': textColor } as CSSProperties}>
    <Button type="button" variant="ghost" className="mlam-track-mini-play" onClick={toggle} aria-label={`${state} Market like a Mystic`}><PlayPause playing={playing} size={18} /></Button>
    <div className="mlam-track-bars" aria-hidden="true">{[0,1,2,3,4,5].map(i => <i key={i} style={{ transform: `scaleY(calc(.12 + var(--b${i}, var(--beat, 0)) * .88))` }} />)}</div>
    <Button variant="ghost" className="mlam-track-mini-title" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })} aria-label="Return to the top">Market like a Mystic<small>{fmt(time)} / {fmt(duration)} · <span className="mlam-swap"><span data-on={playing || undefined}>Now playing</span><span data-on={!playing || undefined}>Paused</span></span></small></Button>
    <span className="mlam-track-mini-progress" aria-hidden="true" style={{ '--progress': duration ? Math.min(1, time / duration) : 0 } as CSSProperties} />
  </div>;

  return <div ref={root} className="mlam-track" data-mini={mini} data-playing={playing} data-started={started} style={{ '--player-opacity': designStarted || playerEngaged ? 1 : .46 } as CSSProperties}>
    <audio ref={audio} loop src={trackUrl} preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onTimeUpdate={e => setTime(e.currentTarget.currentTime)} onLoadedMetadata={e => setDuration(e.currentTarget.duration || 60)} />
    <div className="mlam-track-embed" aria-hidden={mini} inert={mini} onPointerDownCapture={() => setPlayerEngaged(true)} onFocusCapture={() => setPlayerEngaged(true)}>
      <Button type="button" variant="ghost" className="mlam-track-play" onClick={toggle} aria-label={`${state} Market like a Mystic`}><PlayPause playing={playing} size={14} /><span className="mlam-track-play-label mlam-swap"><span data-on={!started || undefined}>Press</span><span data-on={(started && !playing) || undefined}>Play</span><span data-on={(started && playing) || undefined}>Pause</span></span></Button>
      <div className="mlam-track-body">
        
        <div className="mlam-track-meta"><span>MLaM—Side A</span><input aria-label="Seek" type="range" min={0} max={duration} step={0.1} value={time} onChange={e => seek(Number(e.target.value))} /><span>{fmt(time)} / {fmt(duration)}</span></div>
      </div>
      <div className="mlam-track-bars" aria-hidden="true">{[0,1,2,3,4,5].map(i => <i key={i} style={{ transform: `scaleY(calc(.12 + var(--b${i}, 0) * .88))` }} />)}</div>
    </div>
    <p className="mlam-track-hint mlam-design-hint" data-show={designHintReady && !mini && !toolbarEngaged} aria-hidden="true">Design your experience</p>
    <p className="mlam-track-hint mlam-play-hint" data-show={playHintReady && !started} aria-hidden="true">Tap play<ArrowDown size={16} /></p>
    {mounted && createPortal(miniPlayer, document.querySelector('.mlam-bar-player') ?? document.body)}
  </div>;
}
