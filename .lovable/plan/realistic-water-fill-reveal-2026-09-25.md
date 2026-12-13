# Realistic Water-Fill Reveal

## Goal
Replace the rejected social-world takeover with a convincing clear-water flood that rises from the bottom and completely fills the screen.

## Experience
- Keep the prairie visible before selection.
- On **SOCIAL MEDIA**, raise a refractive waterline from below the frame.
- Distort and tint the page beneath the water so it appears submerged rather than covered by a flat layer.
- Add moving caustic highlights, soft depth haze, and sparse bubbles for realism.
- Reveal the existing written content only after the frame is submerged.
- Keep the persistent close control and side-tap dismissal; closing reverses the fill smoothly.

## Technical approach
- Use React Three Fiber and a lightweight custom WebGL fragment shader.
- Render a full-screen water plane with layered procedural noise, animated refraction, Fresnel-like surface highlights, and depth color absorption.
- Animate the water level through a shader uniform so the edge remains organic and continuous.
- Cap pixel density and avoid costly physics or multiple post-processing passes for mobile performance.
- Provide a reduced-motion and WebGL fallback.

## Validation
- Verify opening and reverse closing on phone and desktop sizes.
- Confirm the water visibly rises, fully submerges the frame, keeps text readable, and produces no console or build errors.
