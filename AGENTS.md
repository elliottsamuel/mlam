<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Animate invitation selection from one pre-change and one final layout measurement over the checkmark duration, pinning child positions until completion; growing checkmark widths must not trigger repeated wrap/restart animations.
- Load practice styling with its route module and preserve homepage scroll until practice mounts, then reset before paint; this prevents unstyled frames and the burning opening flashing during navigation.
- Cover homepage-to-practice navigation with a viewport-pinned outgoing snapshot carrying the original playing cloud video until destination art is ready; use opacity-only practice copy transitions with persistent crossfading scenery and reset scroll while copy is hidden to avoid competing movement.

- Subdirectories may have their own AGENTS.md to read before changing files there; route rules live in `src/routes/AGENTS.md`.
- Drive the current homepage's word, glass, and storm transitions from one pure scroll timeline so forward and backward scrolling remain deterministic; archive route CSS must use snapshot-specific selectors to preserve previous designs.
- Present every unavailable homepage choice on the same photorealistic rounded rock that lands over a blurred prairie before its signup content appears.
- Keep unavailable-choice rocks dark enough for white DM Sans copy, and style their signup forms with the homepage's tactile paper aesthetic without automatic field focus.
- Drive the fire, trail, paint, copy, project, and signup journey through one pure viewport-based timeline in one sticky scene; measure duration only on resize to preserve deterministic reverse motion without layout feedback.
- Render dense aspect-specific JPEG trail sprite sheets with scroll-derived fractional frame blending on a canvas, so forward/reverse motion stays smooth and deterministic without video seeks; use native playback for one-shot paint and pause offscreen media.
- Use a nearby-sheet decode window for high-resolution trail sprites so sharper frames do not require decoding the entire sequence into memory at once.
- Prepare brushstroke paint from the established painting textures with broad sequential stroke masks and a fully covered final mask, so coverage does not depend on generated footage leaving white edges.
- Fade the looping cloud video behind signup from the same project exit timeline and pause it offscreen to avoid unnecessary decoding.
- Choose portrait or landscape trail and paint footage by scene aspect ratio; preserve the aerial framing on mobile and hold the completed painting without looping. Keep paint copy opaque during its scene, with only scroll-driven drift and exit, so contrast against the footage reveals the words naturally.
- Fit the agency headline using measured font metrics after fonts load and on resize, so the single-line name uses the available width without clipping or scroll-time layout changes.
- Fit credentials poster rows using font metrics on resize/font readiness; synchronize their entrance to native gust playback, with a timed fallback and static reduced-motion treatment, while keeping their exit scroll-driven.
- Center homepage project and signup cards in the same sticky scene with shared responsive dimension and radius tokens so the outgoing project can recede underneath the incoming signup without a section seam.
- Keep relaxation foreground animation on one scroll-driven set of CSS variables over a fixed video field, avoiding separate opaque section backgrounds during the transition.
- Isolate practice answers/choices by area, persist confirmed skips, gate personalized frames, adapt feeling fragments, and carry relationship context to session-only congratulations; exclude journal data from signup.
- Keep dictation in a testable controller: start synchronously from the tap without a competing mic stream, detect silent startup, drain final results before tidying, ignore stale callbacks, and preserve edits during cleanup.
- Recover failed module downloads with a guarded document refresh sharing the router's retry marker; manual retries refresh because failed imports stay cached.
- Keep scroll sampling alive and pointer-focused controls stationary; invitation jumps land instantly. Bridge hydration with native scroll-linked opening motion and full journey height until the JS timeline paints, so early input responds.
- Use managed app email sending to avoid local email queues.
- Keep call-preparation styling isolated and use a consumed session-only arrival marker for its meditation message, so ordinary meditation visits stay unchanged.
- Select aspect-specific full-frame fire and matching extinction footage on resize, mapping the complete frame to the viewport without masks or inset backgrounds; reserve lower foreground within the render so copy never requires cropping the scene.
- Keep fire/extinction zoom and lift on one pure scroll timeline and lower-log anchor for aligned reverse motion and water handoff.
- Use generated straight-alpha PNG sprite sheets for scenic skywriting with time-derived 60fps canvas playback and pause when hidden; this preserves real flame detail without an opaque video rectangle.
- Smooth skywriting with normalized additive temporal samples and a slowed completed-letter ping-pong timeline; keep path announcements in one persistent polite live region so loops never repeat narration.
- Keep opening path interactions in a dedicated overlay with shared media bounds for fire and extinction clips; reveal water only after playback starts and retain the existing invitation jump so both paths join the same journey without layout resets.
- Fully preload the selected water clip into a revocable browser blob before selection, retaining native preload as fallback and never replacing a playing source; this avoids network waits on tap.
- Scope alternate display fonts and graphic treatments to the credentials callout so shared typography stays unchanged.
- Keep Fives equation and exit in fixed-height zones and cache arena geometry on resize to prevent readiness shifts; font previews use the shared popover for keyboard access.

