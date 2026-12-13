# Handprint-led reverse exit

## What will change
- Replace the broad paint-layer fades with a reverse-style exit: visible handprints slide away individually in a staggered order, echoing the original buildup without popping or shrinking.
- Keep all text and controls above the moving prints, then clear them quickly as the hand movement begins.
- Give the focus view its own lightweight handprint exit layer over the baked painted surface, avoiding a second full 84-image field and the mobile crash it caused.
- Add overlapping pink handprints across the join between scenes so the opening field and baked focus surface read as one continuous painted canvas.
- Coordinate the baked focus surface with the moving prints so it is uncovered progressively rather than disappearing as a separate flat layer.
- Preserve instant dismissal for reduced-motion users.

## Verification
- Test closing from both the opening and focus views at 402×725 and desktop size.
- Confirm the exits read as individual hands sliding away, with no large isolated background fade, exposed seam, replay on Back, overflow, or browser errors.
- Recheck opening, Next, Back, and repeated close cycles for performance.
