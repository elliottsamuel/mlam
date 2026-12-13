/** Keep an unbroken lyric inside the document's content margins. */
export function fitLyric(left: number, width: number, min: number, max: number) {
  const available = Math.max(1, max - min);
  const scale = Math.min(1, available / Math.max(1, width));
  return { left: Math.max(min, Math.min(left, max - width * scale)), scale };
}

export type LyricRect = { left: number; right: number; top: number; bottom: number };
/** Hide the whole glyph when it touches either edge of the lyric rectangle. */
export function touchesLyric(glyph: LyricRect, lyric: LyricRect) {
  const verticalOverlap = Math.min(glyph.bottom, lyric.bottom) - Math.max(glyph.top, lyric.top);
  return glyph.right >= lyric.left && glyph.left <= lyric.right && verticalOverlap > Math.min(glyph.bottom - glyph.top, lyric.bottom - lyric.top) * .2;
}