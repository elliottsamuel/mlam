# Seamless pink handprint transition

## What will change
- Place a deliberate set of late handprints beyond only the right edge of the first view, where the pan would otherwise expose a boundary.
- Fade the completed handprint field into the existing solid pink paint color as the journey begins; use that same pink continuously behind the focus question.
- Center the first message against the full viewport independently of the Next control.
- Slow the horizontal move and replace the aggressive easing with a gentle camera-pan curve plus a very small vertical drift.

## Verification
- Check the completed handprint view, its right edge during the full transition, and the focus view at 402×725 and desktop sizes.
- Confirm no seam, uncovered edge, text offset, overflow, or browser error appears.
- Confirm reduced-motion mode changes views immediately without drift.
