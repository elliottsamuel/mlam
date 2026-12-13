# Prairie redesign

## What will change
- Replace every workshop visual with a full-screen, low-in-the-grass prairie scene.
- Set “The Mystic Method” in a characterful slab serif, with restrained geometric sans-serif supporting copy.
- Turn the five choices into long, subtly varied dark green and brown leaf forms attached among grass blades.
- Layer animated foreground grass over some leaves and background grass behind them for depth.
- On selection, smoothly enlarge the chosen leaf until it fills the viewport, then reveal the relevant destination or email prompt inside it.
- Keep the fallback email signup below the immersive first screen and preserve existing signup behavior.

## Interaction and accessibility
- Keep the unavailable-choice view closable by its close control, backdrop, and Escape.
- Respect reduced-motion preferences and keep all text legible on mobile and desktop.

## Technical details
- Use generated prairie photography as the full-bleed scene, with CSS-drawn organic grass blades and leaf masks for the layered motion.
- Preserve the existing Lovable Cloud waitlist connection and `/social-media` destination.
- Update page metadata and fonts to match the new identity.
