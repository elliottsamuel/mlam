# Directional focus scene

## What will change
- Extend the handmade Next control into a continuous off-screen line with an arrow crossing it, so it reads as a path rather than a standalone button.
- Make Next slide the completed handprint scene left while a second full-screen scene arrives from the right.
- Add the question “What do you want to focus on?” with three choices: “A single post,” “My overall strategy,” and “I’m just getting started.”
- Style the new scene as another tactile part of the same handmade environment, using layered paint, paper, and imperfect physical forms rather than conventional interface cards.
- Keep the close control available throughout and support returning to the first handprint scene.

## Interaction and motion
- The line continues across both scenes, visually tying the transition together.
- The two scenes move as one horizontal environment with a smooth, grounded easing curve.
- Focus choices receive clear pressed and keyboard-focus states; selection remains on the new scene for now.
- Reduced-motion mode swaps the travel effect for an immediate state change.

## Verification
- Confirm the handprint buildup remains performant and the Next path does not interfere with closing.
- Check the complete transition, question, all three choices, return action, and no text clipping at 402×725 and desktop sizes.
