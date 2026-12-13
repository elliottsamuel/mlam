# Fixed show soundtrack player

## What I’ll build
- Turn the existing `/show` top controls into one compact fixed bar containing the home link, attached soundtrack player, and audience link.
- Give the player an understated 1980s sampler/MPC character: tactile transport controls, small track display, progress timeline, elapsed/total time, and volume control.
- Keep playback conventional and accessible: play, pause, seek, volume, clear status, and keyboard-friendly controls.
- Add an optional visualization mode contained entirely inside the player. When enabled during playback, animated meter columns and a reactive display will bring the player to life without changing or obscuring the page.
- Keep the bar slim and responsive, with a condensed phone arrangement that remains readable while scrolling.

## Track handling
- Store the attached 52-second MP3 as a Lovable-hosted asset and stream it through the player.
- Keep playback user-initiated; it will not autoplay.

## Verification
- Test play/pause, seeking, time display, volume, visualization toggle, fixed scrolling behavior, phone/desktop layout, reduced motion, and browser errors.
