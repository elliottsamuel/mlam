# The Mystic Method show page

## What I’ll build
- Add a new `/show` page without changing the existing home experience.
- Create a cinematic, independent 1980s game-show world using atmospheric stage imagery, fog, sweeping light, glowing marquee typography, film grain, and restrained broadcast texture—no vector illustrations or commercial-looking graphics.
- Build the supplied sections as one continuous show experience: opening stage and audience signup, five rounds, interactive points board, High Idea Machine, format comparison, House Band, guided breath break, contestant application, and closing signup.
- Use these five rounds in order: **See Your Destination**, **Visualize the Path**, **Feel the Transformation**, **Follow Your Strategy**, and **Enjoy Yourself**. Round three will be the breathwork round.
- Refer to people only as **Mystic, your host**, **Your Breathwork Guide**, and **The House Band**.

## Interaction and content
- Let visitors award themselves random absurd points and summon rotating High Idea prompts.
- Animate the breath break between “Breathe in” and “Breathe out,” with a clear start/stop control and “go at your own pace” note.
- Connect both audience email forms to the existing signup system and add a working contestant form for name, email, and one-sentence challenge.
- Show a luminous applause confirmation after a contestant application.
- Keep motion smooth and lightweight on phones, with reduced-motion support.

## Visual production
- Generate one cohesive, photorealistic stage image for the main visual atmosphere rather than relying on flat illustration.
- Build supporting atmosphere with soft CSS light, haze, grain, and particles; typography remains the main visual signal.
- Extend the site’s font setup with a suitably condensed broadcast display face while keeping body text clean and readable.

## Technical details
- Add a dedicated TanStack route file for `/show` with unique title, description, Open Graph, and Twitter metadata.
- Add scoped show-page design tokens and styles so the current prairie page remains visually unchanged.
- Add a protected public database table and policies for contestant applications; reuse the current waitlist table for audience signups.
- Record the new page architecture and verify the full experience at 402×725 and desktop size, including forms, points, ideas, breathing control, and browser errors.
