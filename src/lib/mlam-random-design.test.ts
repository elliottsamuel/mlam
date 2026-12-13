import { describe, expect, it } from 'vitest';
import { randomDocumentDesign } from './mlam-random-design';
import { MLAM_PALETTE, paletteContrast } from './mlam-palette';

describe('random document design', () => {
  it('keeps random sizes within the existing slider range', () => {
    expect(randomDocumentDesign(['Georgia'], () => 0).size).toBe(40);
    expect(randomDocumentDesign(['Georgia'], () => .9999).size).toBe(115);
  });
  it('chooses an available font and readable palette colors', () => {
    for (let i = 0; i < 500; i++) {
      const design = randomDocumentDesign(['Georgia', 'Helvetica']);
      expect(['Georgia', 'Helvetica']).toContain(design.font);
      const paper = MLAM_PALETTE.find(c => c.token === design.background);
      const ink = MLAM_PALETTE.find(c => c.token === design.textColor);
      expect(paper).toBeDefined();
      expect(ink).toBeDefined();
      if (!paper || !ink) throw new Error('Random design left the brand palette');
      expect(paletteContrast(ink, paper)).toBeGreaterThanOrEqual(3);
    }
  });
});