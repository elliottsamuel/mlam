# Stabilize the painted journey

## What will change
- Keep the complete painted handprint environment mounted once it has appeared, so pressing Next adds no new prints and returning does not replay the reveal.
- Make all three focus choices white by default; only a choice the visitor taps receives the selected treatment.
- Place all messages, choices, navigation, and close controls above every handprint.
- Remove the lingering pink close: clear the focus background immediately as the handprint gust begins.
- Update the home labels to “Viral Social Media Content” and “Captivating Marketing.”

## Performance and verification
- Avoid mounting or animating a second 84-image handprint field during navigation; reuse the already-painted visual state and animate only the visible field on close.
- Check Next, Back, and close from both views at 402×725, confirming no replay, no newly appearing prints, neutral initial choices, and no browser errors.
