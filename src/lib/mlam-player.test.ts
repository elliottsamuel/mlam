import { expect, it } from 'vitest';
import { MLAM_PLAYER_IDLE_MS, MLAM_MUSIC_FADE_SECONDS, musicFadeValue, slideshowPlayback } from './mlam-player';

it('fades music out and back in over half a second', () => {
  expect(MLAM_MUSIC_FADE_SECONDS).toBe(0.5);
  expect(musicFadeValue({ from: 1, to: 0, start: 10 }, 10.25)).toBe(0.5);
  expect(musicFadeValue({ from: 1, to: 0, start: 10 }, 10.5)).toBe(0);
  expect(musicFadeValue({ from: 0, to: 1, start: 11 }, 11.25)).toBe(0.5);
  expect(musicFadeValue({ from: 0, to: 1, start: 11 }, 11.5)).toBe(1);
});

it('reverses an interrupted fade from its current volume', () => {
  const from = musicFadeValue({ from: 1, to: 0, start: 0 }, 0.2);
  expect(from).toBeCloseTo(0.6);
  expect(musicFadeValue({ from, to: 1, start: 0.2 }, 0.2)).toBeCloseTo(0.6);
  expect(musicFadeValue({ from, to: 1, start: 0.2 }, 0.7)).toBeCloseTo(1);
});

it('waits 2.5 seconds after scrolling before hiding the paused mini player', () => {
  expect(MLAM_PLAYER_IDLE_MS).toBe(2500);
});

it('pauses during portraits and resumes only music that was playing on entry', () => {
  const entry = slideshowPlayback({ active: false, resume: false }, true, true);
  expect(entry.action).toBe('pause');
  const hold = slideshowPlayback(entry.state, true, false);
  expect(hold.action).toBe('none');
  expect(hold.state.resume).toBe(true);
  const exit = slideshowPlayback(hold.state, false, false);
  expect(exit.action).toBe('play');
  expect(slideshowPlayback(exit.state, false, true).action).toBe('none');
});

it('does not start music that was paused on slideshow entry', () => {
  const entry = slideshowPlayback({ active: false, resume: false }, true, false);
  expect(entry.action).toBe('none');
  expect(slideshowPlayback(entry.state, false, false).action).toBe('none');
});

it('captures fresh playback intent on reverse visits', () => {
  const entry = slideshowPlayback({ active: false, resume: false }, true, true);
  const exit = slideshowPlayback(entry.state, false, false);
  const reverse = slideshowPlayback(exit.state, true, false);
  expect(reverse.state.resume).toBe(false);
  expect(slideshowPlayback(reverse.state, false, false).action).toBe('none');
});