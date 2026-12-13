# Rising smoke social-media reveal

## What will change
- Rename the first timber choice from “Social media content” to “Social media.”
- Remove the expanding, rotating timber-board animation entirely.
- Replace it with a full-screen photographic cloudy smoke layer that rises from the bottom, billows upward, and settles as the background behind the existing written content.
- Keep the persistent close control and Escape-key dismissal, with the smoke receding smoothly when closed.

## Technical details
- Use a generated transparent smoke texture rather than vector artwork.
- Build the reveal from a small number of layered smoke elements with offset timing for organic movement and good performance.
- Preserve reduced-motion behavior and verify the result on mobile and desktop.
