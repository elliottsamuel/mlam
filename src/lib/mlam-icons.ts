/** Portraits sit between the heart and logo; the same scroll positions reverse exactly. */
export const MLAM_ICONS_START = 3.25;
/** Five portraits, then the “What do you want to be remembered for?” question frame. */
export const MLAM_ICONS_COUNT = 6;
export const MLAM_ICONS_SPAN = MLAM_ICONS_COUNT * 1.25;
export function mlamIconsJourney(scroll: number, height: number) {
  const t = scroll / Math.max(1, height);
  const local = t - MLAM_ICONS_START;
  const clamp = (v: number) => Math.max(0, Math.min(1, v));
  const frames = Array.from({ length: MLAM_ICONS_COUNT }, (_, i) => {
    const start = i * 1.25;
    return { opacity: clamp((local - start) / .3) * (1 - clamp((local - start - 1.25) / .3)), drift: clamp((local - start) / 1.55) * 18 };
  });
  return { frames, slideshowActive: local >= 0 && local < MLAM_ICONS_SPAN, heartHidden: clamp(local / .3), logo: clamp((local - MLAM_ICONS_SPAN) / .3), openingScroll: Math.max(0, t - Math.max(0, Math.min(MLAM_ICONS_SPAN, t - MLAM_ICONS_START))) * height };
}