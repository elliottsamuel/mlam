import { describe, expect, it } from 'vitest';
import { lyricColors, paletteContrast, quietLyricInk, programColors, programNoteColors } from './mlam-palette';
const palette = [
  { token: 'yellow', rgb: [244,236,75] }, { token: 'blush', rgb: [255,239,248] },
  { token: 'pink', rgb: [237,36,142] }, { token: 'turquoise', rgb: [122,195,183] },
  { token: 'violet', rgb: [83,45,119] },
];
describe('lyric palette', () => {
  it('uses solid contrasting palette colors for the inset note on every main card color', () => {
    for (const main of palette) {
      const note = programNoteColors(palette, main);
      const paper = palette.find(color => color.token === note.paper);
      const ink = palette.find(color => color.token === note.ink);
      if (!paper || !ink) throw new Error('Not a palette color');
      expect(paletteContrast(paper, main)).toBeGreaterThanOrEqual(3);
      expect(paletteContrast(paper, ink)).toBeGreaterThanOrEqual(4.5);
    }
  });
  it('keeps the program paper distinct from its surround and its text readable', () => {
    const surround = palette[1];
    if (!surround) throw new Error('Missing surround color');
    for (const paper of palette) {
      const result = programColors(palette, surround, paper, paper);
      const chosen = palette.find(color => color.token === result.paper);
      const ink = palette.find(color => color.token === result.ink);
      if (!chosen || !ink) throw new Error('Missing palette color');
      expect(paletteContrast(chosen, surround)).toBeGreaterThanOrEqual(1.4);
      expect(paletteContrast(chosen, ink)).toBeGreaterThanOrEqual(4.5);
    }
  });
  it('chooses readable background-word ink for every page color even if text matches paper', () => {
    for (const page of palette) {
      const token = quietLyricInk(palette, page, page.token);
      const color = palette.find(item => item.token === token);
      if (!color) throw new Error('Not a palette color');
      expect(paletteContrast(color, page)).toBeGreaterThanOrEqual(3);
    }
  });
  it('uses only palette colors with readable contrast', () => {
    const pairs = lyricColors(palette, 'pink', 'yellow');
    expect(pairs.length).toBeGreaterThan(1);
    for (const pair of pairs) {
      const ink = palette.find(c => c.token === pair.ink), paper = palette.find(c => c.token === pair.paper);
      if (!ink || !paper) throw new Error('Not a palette color');
      expect(paletteContrast(ink, paper)).toBeGreaterThanOrEqual(4.5);
    }
  });
  it('updates preferred combinations when selected colors change', () => {
    expect(lyricColors(palette, 'violet', 'yellow')[0]?.ink).toBe('violet');
    expect(lyricColors(palette, 'yellow', 'violet')[0]?.ink).toBe('yellow');
  });
});