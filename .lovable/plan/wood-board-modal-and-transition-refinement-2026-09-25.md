# Wood-board modal and transition refinement

## What will change
- Replace the information panel copy with the two supplied paragraphs, preserving the current reclaimed-wood presentation.
- Present each unavailable choice in the same centered wood-board modal style, including its specific email prompt and the existing saved-email confirmation behavior.
- Add a smooth closing fade to both the information and unavailable-choice modals, including backdrop, close-button, and Escape dismissal.
- Shift the full stack of five choice boards slightly lower while preserving spacing and keeping the final board clear of the bottom grass.
- Change “Social media content” from immediate navigation to a staged transition where its own board enlarges, rotates 90 degrees, and settles as a near-full-screen horizontal board. Leave that board empty apart from its existing label until the next content direction.

## Interaction and accessibility
- Keep keyboard and backdrop closing for dismissible modals.
- Prevent duplicate taps during transitions and respect reduced-motion preferences with an immediate, non-rotating fallback.
- Preserve the current waitlist submission and remembered-email behavior.

## Technical details
- Track opening, closing, and social-board transition states so exit animation completes before content is removed.
- Reuse the selected choice’s reclaimed-wood image for each modal rather than the current flat-color full-screen treatment.
- Animate the selected social board from its on-screen position using its measured bounds, then settle it centrally at the viewport-filling size without changing the surrounding prairie design.
- Verify the information modal, all unavailable-choice modals, close animations, and social-board transition at mobile and desktop sizes.
