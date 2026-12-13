import { useEffect, useRef } from 'react';

/** Download early, but only decode the scenic loops while their cards are on screen. */
export function MlamScenicVideo({ src, poster, phase = 'water' }: { src: string; poster?: string; phase?: 'water' | 'glam' }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const abort = new AbortController();
    let blobUrl: string | undefined;
    let disposed = false;
    // Native preload is the fallback; a complete local blob avoids streaming waits on arrival.
    void fetch(src, { signal: abort.signal, priority: 'high' }).then(response => {
      if (!response.ok) throw new Error('Scenic preload failed');
      return response.blob();
    }).then(blob => {
      if (disposed) return;
      blobUrl = URL.createObjectURL(blob);
      // Never replace a source while it is playing.
      if (el.paused) { el.src = blobUrl; el.load(); sync(); }
    }).catch(() => undefined);
    let visible = false;
    const journey = el.closest(phase === 'water' ? '.mlam-week-journey' : '.mlam-stage');
    const phaseAttribute = phase === 'water' ? 'data-water-visible' : 'data-glam-visible';
    const sync = () => {
      const host = el.closest('.mlam-week');
      const resting = host ? host.hasAttribute('data-resting') : visible;
      if (resting && (host || !journey || journey.hasAttribute(phaseAttribute)) && !document.hidden && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.dataset['live'] = '';
        void el.play().catch(() => undefined);
      } else { el.pause(); delete el.dataset['live']; el.removeAttribute('data-playing'); }
    };
    // Hold the still first frame while the card slides; play only once it is fully on screen.
    const observer = new IntersectionObserver(([entry]) => { visible = (entry?.intersectionRatio ?? 0) >= .98; sync(); }, { threshold: [0, .98, 1] });
    observer.observe(el);
    const phases = new MutationObserver(sync);
    if (journey) phases.observe(journey, { attributes: true, attributeFilter: [phaseAttribute] });
    const host = el.closest('.mlam-week');
    if (host) phases.observe(host, { attributes: true, attributeFilter: ['data-resting'] });
    // Prime a decoded frame during the opening, not on the first scroll arrival.
    el.addEventListener('loadeddata', sync);
    const playing = () => { if ('live' in el.dataset) el.setAttribute('data-playing', ''); };
    el.addEventListener('playing', playing);
    el.load();
    document.addEventListener('visibilitychange', sync);
    return () => { disposed = true; abort.abort(); observer.disconnect(); phases.disconnect(); el.removeEventListener('loadeddata', sync); el.removeEventListener('playing', playing); document.removeEventListener('visibilitychange', sync); el.pause(); el.removeAttribute('src'); el.load(); if (blobUrl) URL.revokeObjectURL(blobUrl); };
  }, [src, phase]);
  // Moving cards carry only the still; the video layer exists only while the card rests fully on screen.
  return <>{poster && <img className="mlam-scenic-still" src={poster} alt="" aria-hidden="true" decoding="async" />}<video ref={video} src={src} poster={poster} muted loop playsInline preload="auto" aria-hidden="true" data-still={poster ? '' : undefined} /></>;
}