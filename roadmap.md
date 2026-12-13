# Current homepage and enrollment refinements
- [x] Align portrait info icons closer to the names' baseline; half-second soundtrack fades and paused-visitor behavior verified on phone/desktop, with 10 tests covering fade timing and interrupted reversal.
- [x] Pause music and fade the player during portraits; resume at the logo only if playing on entry. Phone/desktop playback, retained position, reverse visits, paused and never-started visitors verified; 8 tests pass.
- [x] Remove the slideshow question card, crossfade straight into the logo without the heart returning, add 5 biography popups and split the intro line; all five popups and fade samples verified on phone/desktop, 23 tests pass.
- [x] Add a 5-person portrait slideshow between the heart question and logo, ending with a Mystic Message playing card; all portraits, card, controls, logo handoff and reverse scrolling checked at 320px, 402px and desktop; 22 tests pass.
- [x] Give the opening a distinctive centered composition with contrast-safe random colors, a white circular shuffle action beside a 'tap' arrow, stable centered text, and faded dock/player controls until interaction. After shuffle, show 'Tap play'; after playback starts, show 'Design your experience' above the dock. Phone/desktop shuffle, direct-player interaction, cue sequencing and actual playback verified.
- [x] Prevent opening-headline clipping across all typefaces and phone/desktop sizes; extend the slider to 32–160 pt with full pointer travel, fade type changes through a hidden reflow, stabilize both control pills without backdrop blur, and use pale mint for excited/inspired. Browser checks and 27 related tests pass.
- [x] Stabilize Fives loading/entry zones, compact the equation, quiet hints, animate each new operator/deal and home rebound; lighten the toolbar and shorten its background exit; delayed-loading puck positions match exactly on phone, short phone and desktop, all four operators update together, repeated hints stop, return crosses home and toolbar becomes transparent early; 30 tests pass.
- [x] Feature a stationary Fives equation, refine bending edges and Entrée, and restyle the opening with a dark surround, framed tools, typeface previews and roomier canvas; phone/desktop game, entry, font selection, slider dragging, randomize, method dialog, actual audio playback and clean heart exit verified; 12 tests pass.
- [x] Correct lyric fading/collisions, isolate audio visual workload, align program backgrounds, repair Week 2–4 sequencing/art, replace scenic views with overhead water, and preload/refine dialogs and copy; Chrome phone/desktop playback, scroll, water motion, panel readiness and mini return verified.
- [ ] Confirm the remaining Safari crash is resolved: sandbox WebKit crashes during loading even with media/CSS blocked, before audio starts; JavaScript-disabled loading works. Physical Safari playback remains unverified.
- [x] Refine music: delayed hint, readable muted words, apostrophes, deck copy/top return, white/yellow beat-glitch heart and restrained stronger pulses.
- [x] Carry selected formatting into the program card and synchronized brand-word highlights; revise week journey, Week 3 Lake/River departure and Week 5 panel/signup dialog.
- [x] Apply bio, footer, modal and outcome copy; phone/desktop playback, delayed hint, both simultaneous highlights, return-to-top and panel signup verified. Owner opt-in saved with panel source and confirmation shown; 20 tests pass. Panelists and future announcement content await Elliott.
- [x] Contain lyrics within both document margins across all fonts at maximum size; center the formatting-matched mini player with circular control; palette-colored heart copy and subtle audio-driven pulse; dynamic viewport coverage and reverse scroll checked; sharpen guided strategy-to-execution positioning, Week 3 execution and modal copy. Phone/desktop verified, 17 tests pass and preview clean. Physical iPhone Safari browser chrome remains device-only verification.
- [x] Anchor lyric overlays at their word's left edge; add dice randomization with animated size/slider, fading colors and crossfading font snapshots. Phone/desktop live playback, repeated taps, hint dismissal and snapshot cleanup verified; nine tests pass, preview clean.
- [x] Adapt lyric colors to selected document colors with contrasting palette-only combinations; realign vocal phrases and account for audio output delay. Phone/desktop playback and live color changes verified; seven tests pass, preview clean.
- [x] Refine the document-to-heart transition, program frame, hypnotherapy descriptions, dialogs, teacher copy, image loading and social preview; verified desktop/mobile, complete image loading, both dialogs, reverse scroll, sharing image and 4 opening tests.
- [x] Refresh homepage opening, outcomes, illustrated agenda, hypnotherapy callouts, dialogs, portrait and testimonials; apply supplied copy.
- [x] Update group/private inclusions, shared membership benefit and price alignment.
- [x] Verify rendered copy, desktop/mobile presentation, dialog interactions and enrollment links.

# Membership refinements
- [x] Compact practice card with in-flow summary and optional new-window details.
- [x] Stationary membership page, torn header, updated offer, illustrated book and expandable program details.
- [x] Verify page and dialog interactions; phone and desktop checked, four membership tests pass, preview healthy.
- [x] Drop the fire imagery from the practice membership card; it is now a plain paper card in the flow's own style.

# Roadmap
- [x] Build /mlam: document controls, psychedelic heart transition, neon title, outcomes, five-week agenda, teacher, two attributed call signup forms and testimonials; verify desktop/mobile and stored/email delivery.
- [x] Expire shared next-call details one hour after start on current pages and emails, with pending announcement/subscription copy and boundary tests.
- [x] Add November 10 Step 2: Visualize replay above Step 1 with isolated notes; update next call to Wednesday November 11 at 10 a.m. PST and requested preparation copy; move DAA to January 11–February 14, 2027, including email dates. Playback, private save/readback/reload/seek, phone fit and rendered replay/call/program dates verified; 26 tests pass and preview clean. Wednesday's new Zoom link is pending; Tuesday's expired link is removed.
- [x] Replace individual signup alerts with an end-of-day Los Angeles digest covering prior-24-hour tracked traffic, signup/conversion comparisons and saved, consented form text; 12 tests pass, protected handler rejects unauthorized/invalid requests, real digest send confirmed, managed schedule active for 12:05 a.m. Pacific with summer/winter gating. Publish required for production changes; traffic coverage explicitly labeled partial, private unshared notes excluded. Existing viewer copies and explicit presenter/preorder alerts remain unchanged.
- [x] Minimize replay student-note controls and heading, simplify introductory copy, and abbreviate the replay weekday; rendered phone copy and sharing tests checked.
- [ ] Combine replay emails automatically on departure with an hour fallback: blocked by current managed sending lacking delayed delivery; user declines an explicit-send button. Existing immediate sends remain unchanged so saved notes are still emailed.
- [x] Add a compact next-call information card on /replays linking to call preparation; phone/desktop dates, fit and navigation verified.
- [x] Add replay timestamps with video seeking, default-off student sharing and switchable student/personal notes; date, header underline and copy refined. Personal/student timestamps seek to 2:05, reload preserves personal notes, private note excluded from student view, phone has no overflow; five tests pass and test notes removed.
- [x] Add /replays with uploaded Clarify recording, private multiple-note capture, optional emailed copies and consent-based owner sharing; video playback, saved-note readback, phone/desktop and both managed email sends verified; three tests pass, build OK, test note removed.
- [x] Correct /live notch tint with a painted safe-area cover and remove the invisible light loader after readiness; forward/reverse scrolling and departure cleanup verified at 402×725 and 1280×1800, nine tests pass, build OK. Native iPhone Safari tint remains device-only verification.
- [x] /daa: removed "$1,000 / month" price, renamed button to "Get enrollment details", added "And a free guided meditation." line, replaced modal with email-capture form ("Send me the details") that saves the signup, alerts the owner, tags Kit, and sends the enrollment-details email (The program / How to join / Cost / What's included, Substack subscribe button, Taste of Kumara link). Form verified end to end on a phone viewport; test row deleted; 16 tests pass, build OK. Actual inbox delivery is production-only.
- [x] Update /live bio and large-viewport card coverage; blend the notch background reversibly from opening paper to the dark card surround. Rendered copy, forward/reverse colors, exit cleanup and zero drawer-collapse jump verified at 402×725, 375×667 and 1280×1800; nine tests pass and build OK. Actual iOS Safari browser-bar behavior remains device-only verification.
- [x] Update /live copy; reveal app invitation and history together beneath the bar; smooth shared ending motion and retain the dock offset on collapse. Rendered wording and spacing checked at 402×725, 375×667 and 1280×1800; collapse bottom jump is zero, history opens, no overflow/page errors, eight timeline tests pass and preview build OK. Physical-phone feel remains unverified.
- [x] Keep /live’s app invitation beneath the rising call bar on the final call screen; requested copy updated, phone/desktop reveal and reverse scrolling verified, signup drawer opens, eight timeline tests pass.
- [x] Update current call details to Monday November 9 at 10 a.m. PST; refine /live readiness loader, Jobs spacing, supplied bio and pink. Phone/desktop delayed-art startup holds scrolling until readiness, first scroll updates motion, rendered bio and exact pink checked, drawer opens without focus, and preparation shows Monday with the check-back message; 18 tests pass, no page errors. Frozen versions unchanged.
- [x] Restore subtle live slide movement, reduce Jobs quote and refine Mystic bio; shared schedule switches at November 5, 1 p.m. PST to Friday 10:30 a.m. PST and disables Zoom. Phone/desktop rendered copy and same-page deadline updates verified; call-prep joining action changes to check-back dialog; 18 tests pass. Publish before the cutoff to activate this on the public site.
- [x] Refine live opening brand, anchored content scaling, Jobs quote, concise teacher copy and drifting classic cards; update history copy and archive Back navigation. Phone/desktop stationary brand, centered scale, clear closing copy, dock and history round trip verified; six tests pass, no page errors, preview clean.
- [x] Refine DAA copy and learning definitions, dated weeks, e-commerce FAQ, Elite wording, and expandable portrait. Rendered copy, date ranges, new-window homepage link, glossary and portrait outside-close verified on phone and desktop; seven tests pass, no overflow or page errors, build clean.
- [x] Refine /daa copy, glossary, spacing, supplied circular portrait and membership preview; move November 5 call to noon PST everywhere active, remove Zoom link and point call-prep membership to /daa. Phone/desktop portrait, definitions, single MVP underline, membership dialog, live time, pending Join modal and actual DAA navigation verified; 21 tests pass, no page errors or overflow, preview clean.
- [x] Remove /daa ball game, extend opening artwork to the viewport bottom, revise AI copy and use heavier handwritten accents throughout the page. Phone/desktop opening exactly fills viewport, rendered copy confirmed, no game or page errors; six tests pass and preview clean.
- [x] Replace the separate /daa game board with one photographic silver ball falling from the opening onto real text. Phone/desktop arrival, bounce/invitation, decline, keyboard play across 12 real lines and exit verified; 10 tests pass, no page errors or overflow, preview clean. Real phone tilt remains device-only verification.
- [x] Polish /live headline, process invitation, agenda and closing; add an optional scroll-introduced silver-ball tilt game to /daa. Phone/desktop invitation, decline/reopen, keyboard play through all five lines to success, loss and reading-position restoration checked; 14 tests pass. Real phone sensors and Safari permission prompt remain device-only checks.
- [x] Refine /daa curriculum definitions, November 16 start, teacher/enrollment/Elite copy and loader; update /live bio, invitation and November 5 at 9:30 a.m. PST details and welcome. Delayed loading now holds scroll at zero until ready, then scroll remains stable; phone/desktop copy, eight glossary pop-ups, membership dialog, real owner signup and preparation verified; 16 tests pass, no page errors, preview healthy. Promotional program link stays on page rather than in managed confirmation email; inbox receipt and external payment not independently verified.
- [x] Create /daa with tactile scroll-revealed initials, five illustrated weeks, five learning pop-ups, teacher credentials, group/Elite, membership and free-call signup; refocus /live on better design. Phone/desktop, reverse/reduced motion, all art, navigation and real owner signup confirmations verified; ten tests pass and preview healthy. Avatar awaits user photo; next-call date awaits confirmation; external membership payment and inbox receipt not independently verified.
- [x] Reframe /app with the zoomed yellow Circle One introduction and sequential circle unlocking; 59 tests pass, phone/desktop opening checked, real Circle One selections unlock Circle Two, menu gating and progress after reload verified; no page errors, preview build OK.
- [x] Add the transparent Delta Bridging neon logo, edge-to-edge bridge cables, page icon and matching shared-link graphic; phone/desktop rendering, signup jump, public share-image URL and clean preview verified.
- [x] Refocus /live on working too hard, energetic alignment and three clear outcomes; update Tuesday November 3 at 10:00 a.m. PST across current call details and signup emails. Phone/desktop checked with no overflow or page errors; owner signup, welcome send and preparation handoff verified; 15 tests pass and preview build OK. Inbox receipt not independently verified.
- [x] Restore subtle feeling categories, decode circle/lake/river art before reveal, capitalize The Lake/The River, and simplify/stabilize goals; delayed loading, zero sideways scroll and saved goals verified on phone/desktop; 23 tests pass.
- [x] Combine circle opening and compact mixed feeling pills; expand choices and add a persistent animated lake introduction/reflection; phone/desktop selections, navigation and saved choices verified; 22 tests pass.
- [x] Preserve tactile handoff timing using measured pane travel, align exits with drift, add selective editorial fades to 25%, and refine bonus/lesson copy and spacing; repeated forward/reverse handoff and both pop-ups verified at 702×698 and 1280×1800, 26 tests pass, preview clean.
- [x] Extend the tactile PMF frame hold, synchronize its exit with the agency entrance, and simplify agency copy; six tests pass, viewport-sized forward/reverse handoff has zero seam, no page errors, and preview clean.
- [x] Replace /live with Monday’s hour-long story-led showcase, circular portrait, signup and private presenter application; phone/desktop checked without overflow or field autofocus, real owner application saved and confirmed, signup/managed welcome confirmed, 14 tests pass. Inbox receipt and higher conversion remain unverified.
- [x] Refine PMF skill copy, immediate system-font loader numbers, larger retained decoded step art, in-sheet live signup, and shared testimonial FAQ; phone/desktop all five sheets and eight testimonials verified, owner signup confirms in place with welcome sent, 26 tests pass. Inbox receipt unverified.
- [x] Refine PMF color accents, module copy/motion and seamless backgrounds, skill sheets, FAQs/membership/time messages, and bottom live signup; all five pinned modules align with colored wrappers on phone/desktop, sheets/time follow-up verified, owner signup and immediate meditation work, welcome function reports sent, 30 tests pass. Inbox receipt not independently verified.
- [x] Update the next free call to November 2 at 10:00 a.m. Pacific across the invitation, welcome emails and current-site references; all five modules align edge-to-edge on phone/desktop, signup and preparation verified, managed email send confirmed, 28 tests pass.
- [x] Refine PMF next-chapter copy, pinned modules, step-tile layout/gestures, compact selection, FAQs/Elite, office spread, and follow-up email; phone/desktop tiles and dismissal verified, real anonymous and owner-email requests read back, 32 tests pass, preview clean. Final schedule notification delivery remains future work.
- [x] PMF overhaul: soul-tribe lead copy, fading modal backdrops, square step tiles with preloaded cutout art, tap-to-open business-skill sheets, colored "Purpose, motion, fire." curriculum header with energetic-alignment subhead, and full-screen immersive module cards with scroll entrance/exit; 17 tests pass, phone/desktop verified, build OK.
- [x] Replace step-sheet header graphics with five individual cutout-and-text compositions; all five sheets checked on phone/desktop, images load, exact copy and links retained, no overflow or page errors.
- [x] Use exact supplied five-step explanations and distinct immersive artwork for each step sheet; all five images, skills, links and sheet layouts verified on phone/desktop, 16 tests pass, preview clean.
- [x] Refine PMF scroll motion, explanatory method/step sheets, membership sheet handoff and requested curriculum/Elite copy; 23 tests pass, phone/desktop sheets and new-window link verified, static title and scroll-only drift checked, preview clean.
- [x] Update PMF intro hold and word motion, module copy, membership and purchase-intent dialogs, optional time requests, tracking, and remove retired PMF pages. 45 tests pass; phone/desktop dialogs, $1,000 selection total, checkout notice, Substack links and events verified; anonymous 7 PM London request saved and read back. Checkout intentionally unavailable; external Substack payment not performed.
- [x] Reverse PMF stars clockwise without retiming; sharpen five named lessons and concise business skills, update Pacific/flexible schedule with email-linked time requests, and simplify Elite. 25 tests passed; phone/desktop checked without overflow or errors; owner time request saved and waitlist capture read back; preview clean.
- [x] Simplify PMF into a short enrollment-first invitation, five-week details, optional questions and repeated shared membership enrollment; phone/desktop sheet and disclosures checked, seven program tests pass, no overflow or page errors. External Substack purchase not performed.
- [x] Revise PMF introduction and explanation, add existing free-session signup with closeable confirmation, and show five inviting steps; ten tests passed, real owner signup read back, send function returned success, phone/desktop and Keep reading verified. Inbox delivery unverified: no new managed email log (existing idempotent welcome reused).
- [x] Synchronize PMF loader number/bar, reverse MOTION wheels, add scroll-driven star trails and continue sky movement through its exit; eight tests passed, startup and delayed loading synchronized, phone reverse sky matched exactly, desktop checked and preview clean.
- [x] Simplify PMF after The Mystic Method headline: concise positioning, class logistics, audience, PMF connection and existing enrollment; seven tests passed, phone/desktop layout and enrollment dialog verified with no overflow or page errors.
- [x] Keep PMF loading progress moving during stalled transfers and decoding, with a matching startup ramp; ten tests passed and delayed phone loading advanced beyond 20% before revealing the ready scene without errors.
- [x] Complete PMF design-thinking explanation, Elliott introduction, five-week curriculum/mechanics, proposed dates and shared membership enrollment; 15 tests passed, all disclosures and both signup sheets verified on phone/desktop, no overflow/page errors and preview clean.
- [x] Replace the extended Elliott introduction with compact credentials as part of the requested concise PMF page; portrait section no longer needed.
- [x] Strengthen PMF star rotation across the visible night chapter and hold the last sky across decoding boundaries; ten tests passed, phone forward/reverse canvas pixels matched exactly, visible star displacement verified, no page errors and clean preview.
- [x] Extend PMF with a classic advertising chapter, pencil interlude, drafted Mystic Method introduction and showroom/home link; phone/desktop artwork, layouts, home navigation and reverse reset verified, seven timeline tests pass and preview clean.
- [x] Add subtle PURPOSE vibration, MOTION road bounce/lean and faster staggered O wheels, FIRE front flicker and swipe-synchronized left entrance; seven tests passed, phone/desktop entrance and reverse/night questions verified, reduced-motion canvas remained static, and preview clean. Real-device motion remains unverified.
- [x] Refine V2 questions and edition indicator, center and tighten the word stack, synchronize FIRE’s strike-height rise, and try irregular spinning O wheels; six timeline tests and phone/desktop forward/reverse layouts passed with no page errors and a clean preview. Real-device motion remains unverified.
- [x] Refine V2 monumental lettering, rugged scroll-only match, synchronized snappy strike/ignition, cohesive office handoff and complete percentage preload; original corner copy restored. Eight tests passed; phone/desktop forward/reverse screenshots and playing day-water checked with no page errors. Real-device feel remains unverified.
- [x] Preserve PMF V1, build match-led Purpose/Motion/Fire V2 with moonlit water and initials-to-office handoff, add version history; seven timeline tests and phone/desktop forward/reverse journeys, V1/history/home links checked, no page errors. Real-device smoothness remains unverified.
- [x] Create /pmf with tactile 3D lake words and spinning scholarly river-office transformation; three viewport sizes, exact reverse scrolling, reduced motion, no-JS heading and home link verified; three timeline tests pass and preview clean.
- [x] Build /live with focused invitation, shared next-call details, waitlist/Kit signup, dedicated managed welcome, immediate meditation and conversion tracking; five viewport sizes, valid/invalid signup, actual welcome send, native audio playback and call-prep navigation checked; four tests pass and build OK.
- [x] Lock the Prepare page Join button back to the "check back closer to the call" modal and delete the heading above it; phone check found no direct link and no stray heading, modal opens and closes cleanly, build OK.
- [ ] Refine call preparation copy, cards, personal questions, choice spacing/checkmarks, and signed meditation handoff; verify submission and report fresh sign-ups.
- [x] Reveal landing as the fire is mostly extinguished, fully preload water before tap, and verify prompt playback and scroll-back reuse; full blob preload confirmed, landing around 3s on both attempts, invitation reached with no page errors and clean build.
- [x] Quicken opening exits, immediate water playback/crossfade, landing-button arrival, and scenic handwriting while preserving its gentle completed loop; phone check measured playback within 88ms and landing around 6s, scenic completed frame verified, 3 tests passed, no page errors and clean build.
- [x] Restore both opening buttons sliding offscreen before the question fades, including selections after a scroll-back reset; frame samples verified both paths at 402×725 and preview build clean.
- [x] Speed the water crossfade and the fire fade beneath it, extend the smoky hold before the landing button, quicken the skywriting entrance, reset the path choice while offscreen, and re-render the water with embers fully drained; verified new clip playback, landed hold, and clean scroll-back reset at 402×725 with no page errors. Real-iPhone Safari remains unverified.
- [x] Calm scenic skywriting with slower playback and normalized temporal blending, loop only completed lettering with smooth turnarounds, and refresh the sensory screen-reader tour and both path announcements; phone/desktop looping, scroll fade, reduced-motion still, and 5 tests verified. Actual assistive-device speech remains unverified.
- [x] Correct mobile fire lettering with a stationary single-word render, smooth its matched-endpoint loop to 60fps, soften the desktop loop boundary, and gently lift the log-anchored zoom; 26 tests passed and phone/desktop playback, reverse scrolling, and direct-flight landing verified. Real-iPhone Safari remains unverified.
- [x] Re-render complete full-width fire and matching extinction scenes with reserved lower copy space; removed inset framing, verified moving fire and water/landing at 402×725, 1280×1800, and 1440×900; 25 tests passed and preview clean. Real-iPhone Safari remains unverified.
- [x] Uncrop the opening over full-frame ground, delay the tab until the header is passed, balance the question, and replace SVG lettering with rendered 60fps transparent PNG frames; both paths, landing and tab behavior verified at phone/tall desktop/wide desktop sizes; 25 tests passed. Real-iPhone Safari remains unverified.
- [x] Resize opening and add scenic skywriting/direct-flight extinction; verified 5-second water playback, landing-button arrival and handwriting on phone and desktop; 26 timeline tests passed, prompt logged without archiving. Real-iPhone Safari remains unverified.
- [x] Keep original cloud video playing through Continue (30 handoff frames, continuous time advance, zero paused frames); verify readable yellow screen-blended loader and real-answer next question; prompt logged and build clean.
- [x] Reproduce and smooth Continue/navigation and practice screen changes with a pinned outgoing view, opacity-only copy and persistent crossfading art; real-input phone/desktop journeys reached the workshop with stationary heading positions and no errors; 35 practice tests passed; prompt recorded. Safari engine crashed opening the media-heavy homepage, so real-device Safari remains unverified.
- [x] Prevent the Continue scroll/style flash and center the spinner; verified delayed navigation with no homepage scroll reset or unstyled practice frame and zero spinner-center drift across 110 frames; 80 tests passed.
- [x] Animate the tab exit, fade return/direct end-card arrival, and show immediate Continue feedback; verified navigation, right-edge spinner, Back-arrow return fade and direct arrival on phone; 80 tests passed.
- [x] Replace repeated invitation reflow animations with one synchronized 280ms transition; verify selection/reselection on phone and desktop; 80 tests passed.
- [x] Retitle the end card to "What's an area of your life where you want more?" at mid-size; synchronize tab phrase in/out motion; jiggle the down arrow every 10s on the CTA phrase; log prompt.
- [x] Rename areas to A relationship / Money / Work, money-related goal wording, spirituality "If anything were possible" preface; restart preview so tab changes show; log prompt.
- [x] Sharpen the mountain-trail frames, keep camera and natural scenery moving through the sky exit, verify reverse scrolling on phone/desktop, and strengthen the scroll cue; 24 tests passed.
- [x] Replace the trail with a scroll-reversible walk into a lake vista, synchronize the final word and held view, and verify phone/desktop; 24 tests passed.
- [x] Make the opening scroll label smaller and bolder; record the prompt.
- [x] Restore meaningful-progress-only reflection; real positive/no-progress browser journeys and 17 regression tests pass, including blank/skipped safeguards.
- [x] Confirm notify.mysticmethod.com is verified; no IONOS changes required, personalized send trigger remains unconnected and is Lovable’s work rather than a manual user setup step.
- [x] Add empty-answer skip confirmations, personal-life wording, free-drawn loader and final-page copy; verified cancel, every question skipped, and restored completion on mobile/desktop; 14 tests passed.

- [x] Increase Kumara card transparency and add a subtle shadow under its audio player.
- [x] Bridge early homepage loading with native scroll-linked opening motion; verify first scroll during delayed loading and reverse motion at 702px/393px, with 23 timeline tests passing.

- [x] Clean and resize intro logo; refine tab blending, word color, poster spacing and project label.
- [x] Improve relationship-aware practice grammar, remove Other checkbox, enrich loader and update workshop wording.
- [x] Limit meditation project scrolling, open lake in new window; verify mobile/tablet/desktop layouts, real-AI relationship journey and confirmation display, run 38 tests, and log prompt.

- [x] Fix meditation link and centered project composition; animate instant homepage invitation arrival.
- [x] Add relationship selection, fully ready personalized frames, artistic loading and graceful practice/signup transitions; desktop/mobile real-AI and existing-test-email submission checks passed, with 41 regression tests.

- [x] Refine homepage sizes and accent colors, add instant invitation tab/return navigation, and restore expanding selected pills.
- [x] Add the feeling-embodiment frame and enjoyable loading visual; revise practice, confirmation, and meditation wording with grammatical fallbacks.
- [x] Verify desktop/mobile jumps, first taps, real-AI practice flow and confirmation wording; 38 tests passed and prompt logged. Email delivery remains outside this request.

- [x] Extend the badge through credentials, brighten impact, remove the idle scroll-watch timeout and pointer-focus repositioning, and prevent nested scene scrolling.
- [x] Replace wellbeing with spirituality; personalize outcome-first questions and step-one copy with validated generic fallbacks.
- [x] Verify desktop/mobile first-touch selection, badge, scrolling, spirituality navigation, real AI client-goal flow and gibberish fallback; run targeted tests and record the prompt. Real-device Safari remains unverified.

- [x] Recover failed practice module downloads; simulated blocked downloads, bounded automatic refresh, manual retry, and complete practice questions verified.

- [x] Fix microphone dialog overflow and Safari speech startup; simulated live capture/retry and 320/402px/desktop dialogs verified. Real iPhone recognition remains unverified.

- [x] Fix truncated live dictation and final-word capture; verify stop/restart regressions with simulated browser recognition (real-device speech remains unverified).
- [x] Add the elemental screen-reader narration and log the homepage prompt.

- [x] Replace the final homepage signup with five goal-area choices, contextual feedback and selection-gated Continue; tailor the practice opening and verify the journey.

- [x] Refresh the alpine trail imagery without changing scroll timing or frame density; soften the badge entrance and verify both layouts.

- [x] Synchronize the credentials gust and puzzle-like poster assembly, fit varied serif/sans phrases to the frame, and verify both screen sizes.
- [x] Support reduced-motion word/gust/card behavior and update the definition paragraphs; log the prompt.

- [x] Build standalone /practice Step One journey with full-bleed lake/river imagery, editable answers and personal recap.
- [x] Add free October 26 five-day event signup and downloadable recap; defer report emailing and analytics.
- [x] Verify complete practice flow, persistence, navigation, signup and phone/desktop layout.

- [x] Set the agency line to "a new approach to productivity", the paint frame to "Blending business best practices and mysticism", drop the Take 5 icon, collapse that card to its contents while keeping it centred, and use a solid pink button.
- [x] Start trail frames with first visibility, bring agency copy in earlier, and verify forward/reverse motion.
- [x] Update agency, approach, and Take 5 copy with italic “we” and three distinct verb colors; log the prompt.

- [x] Reduce desktop logo and remove the separate smoke layer.
- [x] Widen trail framing, increase JPEG frame density, and slow scroll-driven travel.
- [x] Preserve the paint palette with broad stroked motion and eliminate all final white gaps.
- [x] Replace the ending with a seamlessly looping mostly-sky prairie and verify the journey.

- [x] Convert the existing trail into compressed JPEG sprites with deterministic forward/reverse scrolling.
- [x] Replace paint with colorful thick strokes throughout and complete frame coverage.
- [x] Fade in a looping blue sky behind Take Five and verify both screen sizes.

- [x] Replace trail with a closer, downward-looking Himalayan mountain path.
- [x] Use dark-biased thrown paint and brush strokes accumulating from white; generated footage covers nearly all the frame but retains small white flecks.
- [x] Remove paint headline entrance fade, reveal mask, and shadow while preserving drift and exit; verify both screen sizes and log prompt.

- [x] Replace close-up dirt with a wide mountain-trail drone view from 10–20 feet overhead.
- [x] Fit the larger agency name across the screen with side margins and naturally wrapped supporting words.
- [x] Replace dense-start paint with a white-start accumulating splatter animation; verify visible playback and held ending on both views.

- [x] Replace macro paint with wide-view animated fine splatters and verify visible playback.
- [x] Make trail movement visible, keep the agency name on one line, and left-align the Currents text group with a closer URL.
- [x] Verify phone and desktop playback and layout, record the prompt, and update animation rules.

- [x] Confirm and retain the original centered Currents text formatting from its first appearance.
- [x] Replace faded looping paint with full-frame saturated paint, white selectively italic copy, and a held final frame.
- [x] Add a scroll-driven overhead trail behind the revised agency statement and restart fire on return.
- [x] Verify forward/backward playback and presentation on phone and desktop; record this prompt.

- [x] Fade fire to white, drift agency copy into a full-screen rain interlude, and return to white.
- [x] Smooth the featured card rise, hold for one scroll then drift, and vertically center Take Five.
- [x] Verify the revised journey forward/backward on phone and desktop and log the exact prompt.

- [x] Replace all workshop visuals with an immersive long-grass prairie.
- [x] Turn the five choices into subtly varied dark leaf forms layered among moving grass.
- [x] Add a full-screen leaf zoom transition while preserving each choice’s behavior.
- [x] Verify the prairie layout and interactions on mobile and desktop.

- [x] Replace the current prairie scene with photorealistic, ant-height macro grass and remove synthetic grass artwork.
- [x] Update the supporting sentence with the user-provided product development description.
- [x] Replace wispy grass with dense, thick, monumental blades while keeping a photographic look.
- [x] Recompose all five choices as large, front-and-center, straight-on leaf signs.
- [x] Increase the title and supporting-copy scale and use the revised five-step methodology line.
- [x] Verify the full first screen on mobile and desktop.
- [x] Remove all visible gaps so the frame is filled with thick grass blades.
- [x] Make every choice the same large width and align them precisely in one centered column.
- [x] Enlarge the supporting line and change it to white for legibility.
- [x] Rework grass to match the clean, luminous broad-blade references.
- [x] Give each choice a distinct leaf shape and subtly different natural color.
- [x] Enlarge choice labels, set them in all caps, and remove bold from the supporting line.
- [x] Animate the photographic grass with gentle layered wind movement.
- [x] Replace thin choice leaves with broader, darker photorealistic or painterly leaves.
- [x] Make the grass motion clearly visible and add long foreground blades for depth.
- [x] Reshape the choices toward rounded rectangles and enlarge their condensed labels.
- [x] Increase the space between the title and supporting copy.
- [x] Keep all new grass and reclaimed-wood treatments photorealistic, never vector-styled.
- [x] Give foreground blades varied individual motion while preserving a cohesive gentle wind.
- [x] Replace the subhead with an info-triggered modal and refine the title and choice typography.
- [x] Strengthen the reclaimed-wood choice lettering while preserving its condensed character.
- [x] Add more varied moving grass behind the choices and reduce the front-right grass.
- [x] Make the information icon circular and enlarge the information wood panel with its close control below.
- [x] Make background grass movement visibly richer with an additional varied depth layer.
- [x] Shift the title, prompt, and timber choices slightly lower.
- [x] Remove the hard edge beneath the final timber choice by extending the grass treatment.
- [x] Replace duplicated grass layers with distinct photographic broad- and fine-blade arrangements.
- [x] Give the base field and every grass depth layer subtle independent movement.
- [x] Add four very thin, twice-as-fast blades in the front and vary front/back blade variety.
- [x] Add a static cut-out foreground grass strip along the bottom to thicken the base.
- [x] Restyle the information and unavailable-choice panels as matching reclaimed-wood modals with smooth exits.
- [x] Shift the choice boards lower and add the rotating full-screen social-media board transition.
- [x] Enlarge the social-media board beyond the viewport, add side-tap dismissal, and sequence its new message after the original label fades.
- [x] Remove the desktop hover box from the timber choices and add a visible close control to the expanded board.
- [x] Replace the rotating social-media timber expansion with a full-screen rising smoke reveal and shorten its choice label.
- [x] Replace the social smoke reveal with a colorful ground-up social-media world that becomes a corporate tower.
- [x] Stage the smiling social icons first, then trigger a sharp black-and-white takeover with the supplied copy.
- [x] Keep motion restrained and preserve obvious closing behavior on every device.
- [x] Replace the rejected social-world takeover with a realistic clear-water WebGL fill and reverse close.
- [x] Verify the waterline, submerged treatment, copy reveal, and dismissal on mobile and desktop.
- [x] Replace the flat water tint with optically refracted grass, a dimensional meniscus, caustics, currents, and bubbles.
- [x] Verify the rebuilt water fill and reverse drain visually on mobile and desktop.
- [x] Replace the rejected water reveal with a fast, nearly full-screen stainless-steel panel and close control.
- [x] Verify the steel panel opens and closes cleanly on mobile and desktop.
- [x] Replace the synthetic steel treatment with a photorealistic fabricated stainless-steel sign.
- [x] Verify the photographed sign, content, rise, and close interaction on mobile and desktop.
- [x] Restyle all five creation choices as expressive descriptor/object phrases and update the question copy.
- [x] Replace the steel reveal with a handmade handprint sequence that resolves mostly pink with message and Next control.
- [x] Verify handprint coverage, timing, typography, dismissal, and mobile/desktop layouts.
- [x] Stack each timber label with a white article/descriptor above an offset black object label, using hard shadows only.
- [x] Rebalance the creation prompt into two deliberate lines on mobile.
- [x] Rebuild the reveal on neutral paper with many smaller handprints, mostly pink only through accumulated paint.
- [x] Use an elegant light serif, remove the headline panel and Next inset line, and restyle the close control as torn white paper.
- [x] Verify the refined landing labels and reveal sequence on mobile and desktop.
- [x] Return each timber choice to one line with a slightly larger object label.
- [x] Replace the handprint grid with an accelerating, individually scattered takeover over the live prairie.
- [x] Change the reveal message to the new two-line white copy and verify mobile and desktop.
- [x] Smooth the handprint pacing, simplify the prints into cleaner solid shapes, and improve descriptor readability.

- [x] Attach a continuing directional line and arrow to Next, then slide into the new focus question with three choices.
- [x] Verify the scene transition and focus choices on mobile and desktop.
- [x] Continue the accumulated handprint surface seamlessly into the focus scene, without extending the hidden prairie.
- [x] Extend handprint coverage beyond only the right edge, center the reveal copy, and soften the horizontal pan.
- [x] Keep the painted canvas fully continuous during the pan and scatter the handprints outward on close.
- [x] Keep focus controls above the paint, continue the directional line without a break, and make the gust close reliably from either scene without crashing.
- [x] Stabilize the painted scene across Next and Back, neutralize focus choices, tighten close clearing, and update the two home labels.
- [x] Keep all social copy above the moving paint, unify both gust exits, and shorten the home label to “social content.”
- [x] Replace broad social-exit fades with staggered sliding handprints and strengthen the painted join between both views.

- [x] Build the complete /show game-show experience from the supplied brief and verify every interaction.

- [x] Replace the Social Content handprint journey with a vibrant ’80s stained-glass transition and palette-shifting focus choices.
- [x] Recompose Social Content with nine larger, translucent, textured glass shards and richer overlap.
- [x] Remove only the solid pink backing layer from Social Content for review.
- [x] Remove the remaining transition flash and give every glass pane a fast, dramatic opposite-direction exit.
- [x] Replace the pane field with six tactile, semi-transparent glass pieces whose overlaps mix visibly, then pull them out through nearby side edges.
- [x] Flatten the six glass pieces, remove the settling jump, and add a subtle late darkening layer.
- [x] Replace the chunky sea-glass pieces with six thin, irregular rectangular stained-glass sheets.
- [x] Restore the earlier lightweight nine-pane angular glass design and remove the rendered sheet assets.
- [x] Restore the two-screen Social Content journey with larger upper panes, faster assembly, settled tint, and a continuous hand-drawn path.
- [x] Refine the glass composition, gradual purple tint, two-screen sizing, Back control, and coordinated close.
- [x] Remove the floating inner panes, smooth and quicken the full close, update the website label, and enlarge italic descriptors.
- [x] Replace all four unavailable-item panels with a thrown photorealistic rock and delayed signup reveal over a blurred prairie.
- [x] Darken the signup rock, remove automatic field focus, and match its white sans-serif form treatment to the homepage.
- [x] Replace the show’s single breath orb with three selectable timed rhythms and an animated square-stage visual.
- [x] Correct all breath paths and counts, morph the stage by pattern, update requested copy, and preload the signup rock.
- [x] Replace the Social Content focus choices with a progressive persona builder, avatars, reflection prompts, and voice-assisted description.
- [x] Refine the persona builder with preloaded portraits, irregular glass questions, larger copy, and immersive help and attribute overlays.
- [x] Sequence the persona introduction, inset all question controls, and add a vivid glass response to each selection.

- [x] Split the persona introduction into three manually navigated frames with forward and back controls.
- [x] Make persona question spaces taller and replay a richer full-panel response on every selection.
- [x] Square all avatar choices, simplify upload to its icon, and make custom “Other” answers editable in place.
- [x] Verify the revised persona flow on phone and desktop.
- [x] Fix the intro frame height, persistent step label, and copy scale.
- [x] Speed the selection flourish and keep every question number visible.
- [x] Rename gender choices and transform Other choices into inline editors.
- [x] Verify the tightened persona flow on phone and desktop.
- [x] Add the supplied soundtrack to a fixed `/show` media bar.
- [x] Build play, pause, seek, time, volume, and visualization controls.
- [x] Verify player interaction, scrolling, and phone/desktop layouts.

- [x] Start a separate magical homepage draft with a swirly angled wordmark and generated colorful smoke loop.
- [x] Build a cloud-led scroll reveal of “What is creativity?” while preserving existing pages.
- [x] Verify the new homepage's video playback and cloud reveal.

- [x] Preserve the original magical design at /home_001 with its exact creation prompt and isolated styling.
- [x] Move the prairie to /5 and use the magical design at / without duplicating /home.
- [x] Restyle the logo as chalk, remove unwanted controls, and add upward-flowing video and layered clouds.
- [x] Verify the homepage versions and /5 on desktop and phone without browser errors.
- [x] Preserve the current homepage as /home_002 with isolated snapshot styles and correctly associated prompt records.
- [x] Build the calmer looping intro, reversible stained-glass word journey, and rendered window storm with an attributed quote.
- [x] Add the contrasting K link below 5, log this exact prompt, and verify the complete scroll journey and archive.
- [x] Flat cutout wordmark blended with flames, bigger logo, deeper fire fade at quote, agency section with Currents river card (Oct 19, 2026)
- [x] Fixed logo black box (transparent wordmark), longer Blake quote linger, pink "Where we get mystical", "Take five" relaxation email signup (Oct 19, 2026)
- [x] Quote type drift, difference-blend logo, email sequencing question raised (Oct 19, 2026)
- [x] Standalone page with Taste of Kumara track player, projects intro, overhead lake card "Take a Dip in The Lake" (Oct 19, 2026)
- [ ] Kit integration (deferred by user)
- [x] Lower and extend the Blake quote without changing its initial reveal time.
- [x] Stabilize the Currents rise, delay its label, and add a fade/70% scale exit beneath a matching Take Five card.
- [x] Verify homepage scrolling forward and backward and record the exact prompt.
- [x] Refine homepage quote timing, first-scroll logo scaling, and two-scroll Currents hold.
- [x] Replace relaxation background with a complete overhead pond, refine foreground fades, and add project links.
- [x] Verify both page journeys on phone and desktop and log the request.
- [x] Add the period to the agency line and recast the paint frame as one sentence with creativity, productivity, and impact colored and popped in sequence; verify phone/desktop.
- [x] Make the tab arrow jiggle with a stronger rotation swing and nudge the featured project label down; verified ±23° rotation on phone/desktop and a 13.6px downward shift, 80 tests passed.
- [x] Build /callprep session-prep page: logo, five-step tagline, next-call call-out (Mon Oct 26, 10:00 a.m. PST), locked Join button with check-back modal, three preparation steps, optional share-your-goal form (area, challenge/goal, details, optional name, expandable extra questions) saved to call_prep_shares (Oct 26, 2026)
- [ ] Enable the Join the call link ~10 min before the call (set CALL_LINK in src/lib/callprep.ts) — waiting on Elliott's link

# Membership + practice card overhaul (Oct 26 eve)
- [x] Membership page: rename Express interest → Request start date; modal headline "Request start date"; copy "The first program will start in November and will be the topic that the most people express interest in."; button "Keep me in the loop".
- [x] Email lives inside the request modal (last field, no second screen); remove "No account needed"; skip link text "Skip"; no auto-focus on note field.
- [x] Persist email (mm-email) and reflect it back with Edit button; never re-prompt once saved.
- [x] Pending banner: "Your interest in {topic} has been expressed." + "Provide your email for updates."; after email saved, message becomes "We'll keep you posted as soon as the start date of this program is announced."
- [x] Remove "Run one after another" from hero; remove "Add a comment" and public notes; remove tally/bullet counts.
- [x] Program detail callouts: subtle background, tiny 3D, raised when expanded.
- [x] Elite: headline "I take on five private coaching clients at a time."; new body copy; button "Have a conversation" → https://form.jotform.com/252987984518075.
- [x] Practice membership card: full-screen dark invitation modal, close button top corner, 3 scrollable illustrated screens (whimsical mystical, minimal text); remove "I want to learn more now", "You'll be able to learn more at the end of this flow", "Continue my practice".
- [x] Generate 3 whimsical illustrations + slow daytime flame video for the card.
- [x] Remove membership card from the "what you feel is available" frame; move it to replace "Other ways to learn the Mystic Method" section.
- [x] Card Learn more → same modal + bottom "Learn more" button → /membership; if no email yet, interstitial "Enter your email below to stay in the loop about {next live event}" (global constant) with Keep me in the loop + small Skip link.
- [x] Add membership card to congratulations page and bottom of call prep page.
- [x] Verify on phone viewport; run membership tests; log prompt.
- Verified at 402px: request modal, skip/held state, email reflect+edit, saved message, elite link, invite modal (3 screens, no autofocus), gate skip/save, confirmed+callprep cards; 3 tests pass, build clean.

# Safety guard + membership polish (Oct 26 late)
- [x] Goal safety classification in summarizeGoal (safe flag); unsafe goals redirect to a warm crisis-resources screen (988, Crisis Text Line, 911) with "Write a different goal"; verified live with a harmful test goal.
- [x] Congratulations bullets: next call from NEXT_FREE_CALL, "Become a Mystic Method member for all the replays" opens the shared invitation dialog, email-details bullet removed.
- [x] Invitation: "5" numerals, diagonal corner image exits with slight scale-down and minimal fade, vertical-only text motion; verified mid-transition at 402px.
- [x] "Become a member" button after program list opens bottom sheet with Substack subscribe copy, limited-time coaching bonus, and https://midlifemystic.substack.com/subscribe link; verified at 402px. 5 tests pass, build clean.
- [x] /app organized view: Currents (by circle/priority, sub-currents, easy priority), Drops (unassigned first, parent + date), weekly Calendar; animated tabs, back button, menu on top; account success → next open circle; Kumara copy, close button, darkening and info-sheet animation; per-circle meditation copy. Phone checked; 54 circles tests pass.
- [x] Update next call to Friday, November 13 at 10:30 a.m. PST everywhere and remove the Zoom link so call-prep shows the check-back message; shared schedule plus test updated, rendered call-prep/replays/live copy and check-back dialog verified, 5 schedule tests pass, build clean. Friday Zoom link pending.

# Current homepage refinements
- [x] Player top-aligned and audio stress-tested in Chromium.
- [ ] Safari-specific crash remains unresolved: automated WebKit exits before playback; reduced animation workload is verified only in Chromium.
- [x] Refine full-screen logo, overlapping Week 3/4 transitions, scenic hypnotherapy loops, and requested copy/modal updates.

# Homepage motion and water refinements (Nov 15)
- [x] Loop soundtrack; refine logo life and transparent card handoff.
- [x] Contrast the inner note with solid palette colors; apply dictated week copy.
- [x] Smooth Week 2–5 depth, short holds, drifting copy, and divider; prevent Week 2 reappearing.
- [x] Shoreline lake, seamless water loops, full-image reversed-out copy, no icons.
- [x] Verify playback, scroll sequence, copy, and phone/desktop presentation.

# Rendered logo and step refinements (Nov 15)
- [x] Replace logo bobbing with restrained pulse; delay fade until card nears halfway.
- [ ] Render chrome/neon logo loop—blocked: insufficient video-generation credits.
- [x] Hold Step 1; keep Step 2 darkening full-screen; hide Step 3 behind fully arrived Step 4 reversibly.
- [x] Yellow/purple vertically centered water copy; update Week 2/3 copy.
- [x] Replace lake with fresh shoreline ripples and a lightweight forward-only loop.
- [x] Verify existing playback, reverse scrolling, and phone/desktop layouts.

# Reading and card refinements (Nov 15)
- [x] Apply dictated copy, session labels, label-only yellow backgrounds, and testimonial paragraph break.
- [x] Fade paused player while reading and pin it to viewport top.
- [x] Keep Week 3 background unscaled; restore blue Week 3 reference; remove Week 5 border and delay Week 4 darkening without changing timing.
- [x] Verify playback, reading fade, copy, and transitions on phone and desktop; 14 timeline tests pass.

# Water and reversible step polish (Nov 15)
- [x] Keep Step 4 shade full-screen and eliminate background/viewport jumps without changing sequencing.
- [x] Apply dictated call, testimonial, hypnotherapy, and Week 5 copy.
- [x] Replace both water scenes with lightweight forward-only seamless loops and preload before arrival.
- [x] Verify forward/reverse motion, water playback, and copy on phone and desktop.

# Bright water and animated logo (Nov 15)
- [x] Remove water darkening, preload and prime scenes, and add session-label spacing.
- [x] Set paused mini-player reading delay to 2.5 seconds with a small safe top gap; change Week 4 angle to approach.
- [x] Replace the static logo with a full-scene chrome/neon seamless loop, preserving the handoff.
- [x] Verify media readiness, player delay, copy, and phone/desktop rendering; 21 tests pass and no page errors.

# Restore original logo presentation (Nov 15)
- [x] Restore original chrome lettering over full-screen neon scenery without changing the card handoff.
- [x] Verify width-filling artwork on phone and desktop; original scenery covers the viewport, artwork loads, and no page errors occur.

# Current request
- [x] Replace the 5-week copy and give practical/immersive bullets distinctive styling; retain Week 5 panel.
- [x] Render the calligrapher playing card and smooth its entrance, drift hold, and exit.
- [x] Verify reading, forward/reverse scrolling, and panel on phone and desktop.
# Manual-entry curtain and tension launch
- [x] Add manual Enter, sculptural grab cue, opposite-direction pull launch and power meter, soften glow, fade game arrival and gather curtains for page entry; phone/desktop and early-loading game verified, four launch tests pass. Physical-phone feel remains unverified.

# Softer curtain game
- [x] Soften hand, remove meter/tether, allow edge pulls, align launch to the board sun, return to center, react to bottom-button collisions, and gather a continuous curtain photo; 7 tests and phone/desktop interactions verified.
