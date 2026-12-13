export const MLAM_PALETTE = [
  { name: 'Yellow', token: 'var(--brand-yellow)', rgb: [244, 236, 75] },
  { name: 'Blush', token: 'var(--mlam-blush)', rgb: [255, 239, 248] },
  { name: 'Pink', token: 'var(--brand-pink)', rgb: [237, 36, 142] },
  { name: 'Turquoise', token: 'var(--mlam-turquoise)', rgb: [122, 195, 183] },
  { name: 'Violet', token: 'var(--mlam-violet)', rgb: [83, 45, 119] },
] as const;

export type PaletteColor = { token: string; rgb: readonly number[] };
const luminance = (rgb: readonly number[]) => rgb.reduce((sum, value, i) => {
  const channel = value / 255;
  return sum + (channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4) * ([.2126, .7152, .0722][i] ?? 0);
}, 0);
export const paletteContrast = (a: PaletteColor, b: PaletteColor) => {
  const x = luminance(a.rgb), y = luminance(b.rgb);
  return (Math.max(x, y) + .05) / (Math.min(x, y) + .05);
};

/** Vary ink/paper combinations, favoring the viewer's selections without sacrificing readability. */
export function lyricColors(palette: readonly PaletteColor[], text: string, page: string) {
  const pairs = palette.flatMap(ink => palette.filter(paper => paletteContrast(ink, paper) >= 4.5).map(paper => ({
    ink: ink.token, paper: paper.token,
    priority: Number(ink.token === text) * 3 + Number(paper.token === page) * 2 + Number(paper.token === text),
  })));
  return pairs.sort((a, b) => b.priority - a.priority);
}

/** Keep the chosen paper when distinct; otherwise use a contrasting brand paper. */
export function programColors(palette: readonly PaletteColor[], surround: PaletteColor, paper: PaletteColor, ink: PaletteColor) {
  const readablePaper = (color: PaletteColor) => Math.max(paletteContrast(ink,color), ...palette.map(candidate => paletteContrast(candidate,color))) >= 4.5;
  const chosen = paletteContrast(paper, surround) >= 1.4 && readablePaper(paper) ? paper
    : palette.filter(color => paletteContrast(color, surround) >= 1.4 && readablePaper(color)).sort((a,b) => paletteContrast(a,surround) - paletteContrast(b,surround))[0] ?? paper;
  const readable = paletteContrast(ink, chosen) >= 4.5 ? ink
    : [...palette].sort((a,b) => paletteContrast(b,chosen) - paletteContrast(a,chosen))[0] ?? ink;
  return { paper: chosen.token, ink: readable.token };
}
/** Muted headline ink must still contrast with any selected page color. */
export function quietLyricInk(palette: readonly PaletteColor[], page: PaletteColor, selected: string) {
  const readable = palette.filter(color => paletteContrast(color, page) >= 3);
  return readable.find(color => color.token === selected)?.token
    ?? readable.sort((a, b) => paletteContrast(b, page) - paletteContrast(a, page))[0]?.token
    ?? 'var(--mlam-ink)';
}

/** The inset note uses solid palette paper, distinct from the main card, with readable palette ink. */
export function programNoteColors(palette: readonly PaletteColor[], paper: PaletteColor) {
  const options = palette.filter(candidate => paletteContrast(candidate, paper) >= 3);
  const note = options.sort((a, b) => paletteContrast(b, paper) - paletteContrast(a, paper))[0] ?? paper;
  const ink = [...palette].sort((a, b) => paletteContrast(b, note) - paletteContrast(a, note))[0] ?? paper;
  return { paper: note.token, ink: ink.token };
}
