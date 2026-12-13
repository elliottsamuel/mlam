/** Keep paused controls available briefly after the final reading swipe. */
export const MLAM_PLAYER_IDLE_MS = 2500;
export const MLAM_MUSIC_FADE_SECONDS = 0.5;

export type MusicFade = { from: number; to: number; start: number };

/** Sample interrupted fades so rapid reverse swipes never jump in volume. */
export function musicFadeValue(fade: MusicFade, now: number) {
  const progress = Math.max(0, Math.min(1, (now - fade.start) / MLAM_MUSIC_FADE_SECONDS));
  return fade.from + (fade.to - fade.from) * progress;
}

export type SlideshowPlayback = { active: boolean; resume: boolean };

/** Capture intent only on entry, not on subsequent paused scroll frames. */
export function slideshowPlayback(state: SlideshowPlayback, active: boolean, playing: boolean): { state: SlideshowPlayback; action: 'pause' | 'play' | 'none' } {
  if (state.active === active) return { state, action: 'none' };
  if (active) return { state: { active: true, resume: playing }, action: playing ? 'pause' : 'none' };
  return { state: { active: false, resume: false }, action: state.resume ? 'play' : 'none' };
}