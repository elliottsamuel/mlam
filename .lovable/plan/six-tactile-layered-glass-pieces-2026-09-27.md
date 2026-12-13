# Six tactile layered-glass pieces

## What will change
- Replace the current nine panes with exactly six larger, fuller pieces that feel like thick handmade stained glass or sea glass.
- Bake color, surface texture, bubbles, highlights, and edge thickness into each piece so it reads as one physical layer rather than separate color and texture sheets.
- Keep each piece translucent enough for neighboring colors to mix visibly where the glass overlaps.
- Preserve the current vibrant cyan, magenta, coral, amber, lime, and violet palette, centered copy, and white paper choices.
- Remove any full-screen tint or shine layer that can flash during opening or closing.
- Pull left-side pieces quickly through the left edge and right-side pieces through the right edge; middle pieces choose the nearer side instead of crossing the screen.

## Technical details
- Use six transparent rendered glass assets, each with a distinct broad asymmetrical silhouette and tactile surface detail.
- Keep movement on each whole asset so its texture and color cannot separate during animation.
- Use simple opacity and transform animation only, avoiding expensive live filters during motion.

## Verification
- Check opening, palette changes, and closing on phone and desktop.
- Confirm exactly six physical layers are visible, overlaps mix naturally, no overlay flashes, and no pane crosses the full screen on exit.
