# Focus-layer and close-performance fix

## What will change
- Place the second-screen question and all three answer buttons in an explicit foreground layer above every handprint.
- Continue the directional line across both scenes without a visible break at their join.
- Keep the existing handmade painted composition and continuous pan unchanged.
- Reduce the closing workload by animating only the currently visible scene’s prints, removing unnecessary permanent compositor hints, and make the slightly slower center-outward gust work from either scene.
- Verify opening, panning, button interaction, and closing at the current phone size and desktop size, including repeated closes and browser errors.

## Technical details
- Establish isolated z-index layers for the pink base, raster handprints, content, navigation, and persistent close control.
- Avoid simultaneously transforming both complete 84-print fields during dismissal; animate the active field only and release `will-change` after the entrance sequence.
- Keep the raster assets, current print count during the reveal, no-fade transition, and outward gust direction.
