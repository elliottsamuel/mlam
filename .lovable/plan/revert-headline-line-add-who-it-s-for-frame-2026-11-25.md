# Revert headline line + add "Who it's for" frame

## 1. Revert
Remove the gray second sentence ("Introducing a new type of learning experience for creative revolutionaries."). The opening headline goes back to "Your work deserves a larger audience…".

## 2. New full-screen frame (after the playing card, before "What is my Mystic Message?")

### Copy (yours)
```text
Market Like a Mystic is for

  creatives,
  free thinkers,
  and the often misunderstood,

who know what they offer is valuable
and are ready to have a bigger impact.

In 5 weeks, you'll clarify your Mystic Message
so you can talk about your work with confidence
and draw in the people it's meant for.
```

### How it looks
- A full-screen frame on a deep palette color, so it reads as its own scene after the card leaves.
- "Market Like a Mystic is for" in small caps. The three groups appear one at a time as you scroll, in large lettering. Each sits on a slightly tilted torn paper scrap, the same tactile style as the credentials callout. "the often misunderstood" gets the pink handwritten script.
- The "who know what they offer is valuable…" line fades in underneath.
- Second beat: the list gently recedes and the "In 5 weeks…" sentence takes over, with "Mystic Message" emphasized in pink. This sets up the question answered in the next section.
- All motion follows scrolling, forward and back, with nothing jumping.

## Technical details
- Restore MLAM_HEADLINE to the 6-word version. Remove MLAM_HEADLINE_SUB_START, the data-sub attribute and its CSS (reverses commit cb0e802).
- New pure `mlamAudienceJourney(scroll, height)` timeline in mlam.ts, with tests for forward/reverse determinism.
- A sticky section in index.tsx between the card pin and the explainer. Styles go in mlam.css and reuse the torn-cotton-paper asset.
