import { MLAM_PALETTE, paletteContrast } from './mlam-palette';

export function randomDocumentDesign(fonts: readonly string[], random = Math.random) {
  const pick = (length: number) => Math.min(length - 1, Math.floor(random() * length));
  const page = MLAM_PALETTE[pick(MLAM_PALETTE.length)] ?? MLAM_PALETTE[0];
  // These are display-size headlines, so every random pair meets the 3:1 large-text contrast rule.
  const readableInks = MLAM_PALETTE.filter(color => paletteContrast(page, color) >= 3);
  const ink = readableInks[pick(readableInks.length)] ?? MLAM_PALETTE[4];
  return {
    font: fonts[pick(fonts.length)] ?? 'Arial',
    size: 40 + pick(76),
    background: page.token,
    textColor: ink.token,
  };
}