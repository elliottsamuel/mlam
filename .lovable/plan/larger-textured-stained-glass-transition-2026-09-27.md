# Larger textured stained-glass transition

## What will change
- Reduce the Social Content glass assembly from 18 panes to 9 much larger, irregular pieces.
- Keep the current cyan, magenta, coral, amber, lime, and violet palette.
- Give every piece translucent glass depth: mottled color, faint ripples, cloudy imperfections, edge highlights, and restrained dark leading.
- Let overlapping pieces visibly mix colors with each other and briefly reveal the prairie through the glass as they arrive.
- Preserve the existing copy, paper-style choices, palette changes, and reverse close behavior.

## Technical details
- Keep the effect lightweight and phone-safe by building the texture with layered CSS gradients, blending, transparency, and one shared grain treatment rather than loading large raster images.
- Recompose the nine polygons so they overlap during travel, then settle into a complete field without gaps.
- Adjust the stagger and depth order so the larger shards arrive as distinct physical pieces rather than a flat wipe.

## Verification
- Check opening, each of the three palette changes, and closing at phone and desktop sizes.
- Confirm the glass remains textured and translucent during motion, settles behind all copy and controls, and causes no overflow or browser errors.
