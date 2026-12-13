# Continuous painted canvas and gust close

## What will change
- Remove the background and handprint fades from the horizontal move so both views remain visibly painted throughout the entire pan.
- Extend the accumulated pink handprint composition across the join and through the focus view, using overlapping raster prints to hide the boundary without introducing a separate backdrop transition.
- Keep the first message centered and preserve the slower camera-like pan.
- Replace the social view's current fade-and-shrink close with a quick center-out gust: individual handprints scatter in varied outward directions while the copy and controls clear rapidly, revealing the prairie beneath.
- Keep the persistent close control outside the moving canvas and make the gust work from either section.

## Motion and performance
- Reuse the existing optimized handprint images and assign lightweight CSS motion variables rather than adding more image files or visual filters.
- Stagger the gust only slightly so it reads as one strong burst rather than a slow sequence.
- Reduced-motion mode will dismiss immediately without the gust or pan.

## Verification
- Check the complete transition at 402×725 and desktop size, including the join at mid-pan, for any fade, seam, exposed prairie, or overflow.
- Close from both the opening and focus views and confirm the handprints move outward from the screen center before the prairie is revealed.
- Confirm there are no browser errors or performance regressions.
