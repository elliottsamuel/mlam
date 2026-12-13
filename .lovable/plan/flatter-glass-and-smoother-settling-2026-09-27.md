# Flatter glass and smoother settling

## What will change
- Keep the current six-piece composition and vibrant cyan, magenta, coral, amber, lime, and violet palette.
- Simplify each pane so it reads as thinner, flatter translucent glass with much less visible surface texture and depth.
- Remove the small settling bounce so every pane eases cleanly into its final position without a jump.
- Add one subtle darkening layer only after the pieces have nearly settled, fading in gently enough to avoid a visible flash.

## Technical details
- Reduce contrast, saturation treatment, heavy shadowing, and dimensional blending on the glass images without changing their layout.
- Replace the overshooting final keyframes with a continuous decelerating transform.
- Keep the darkening layer behind all copy and controls, and disable its transition for reduced-motion preferences.

## Verification
- Check opening, palette changes, and closing at phone and desktop sizes.
- Confirm the glass is flatter, the final motion does not jump, the darkening is subtle, and no overlay flashes during entry or exit.
