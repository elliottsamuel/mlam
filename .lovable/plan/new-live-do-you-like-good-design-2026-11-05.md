# New /live: "Do you like good design?"

A story-led page that changes how people think about design, then invites them to the free call through a small footer that opens when tapped.

## The story, in scroll order

Each chapter is a "sheet" that slides up over the one before it, like layered paper, posters and photos stacked on a desk. The style is open and exploratory: each layer can have its own texture (newsprint, kraft paper, gallery white, a photo layer), so the page shows creativity without being tied to one look.

1. **Opening**: big question: **"Do you like good design?"** Below it, smaller text appears: *"Great, me too. But what is good design?"*
2. **Steve Jobs layer**: photo with a pull quote:
   > "Design is the fundamental soul of a man-made creation that ends up expressing itself in successive outer layers of the product or service."
   > Steve Jobs, Fortune, 2000
3. **The reframe**: "Apple didn't succeed because its computers looked beautiful. It succeeded because it made personal computing feel accessible."
4. **Table stakes**: "Today, good design is table stakes for every business, and for every person bringing their gifts to the world."
5. **The usual answer**: the familiar list slides in as separate cards: **hierarchy, typography, color theory, layout and grid, white space, contrast**. Then they get pushed aside by: *"These matter. But what matters more is the thinking behind them."*
6. **Meet Mystic**: round portrait (the same one from /daa).
   > Hi, I'm Mystic. I've had a 25-year creative career, first as an advertising art director making global campaigns, then as a UX designer creating apps used by millions around the world. Along the way I developed an approach to design thinking that has helped countless designers do better work. I've taught it at Stanford University, and now I want to teach it to you.
7. **The call**: the five-step process, the agenda (bring a challenge, learn the process, create from inspiration), Q&A at the end, and a link to the five-week program.

## Fixed footer signup

- **Closed**: a thin bar at the bottom showing "Free live call · Thu, Nov 5 · noon PST" and a small **Join the call** button.
- **Open**: the bar slides up into a card, shows the email field and puts the cursor in it. Tapping outside closes it.
- After signing up, it shows the same confirmation and meditation as today.
- Signup emails to you, Kit tagging and the DM/comment/bio source links all keep working.

## New tracking

- Each time someone taps "Join the call", it records which chapter they were reading and how far down the page they were.
- Reporting can then show: page visits → footer opens (by chapter) → signups, per Instagram source.

## About the Steve Jobs photo

- **The quote**: fine to use with credit.
- **The photo**: most photos of Jobs are copyrighted, and using his face to sell something can look like an endorsement. Some photos on Wikimedia Commons are free to use with credit. One example is Matthew Yohe's 2010 portrait. Even so, the safest choice for a sales page is a photo you license, or an illustrated or pencil-sketch portrait made in the page's style.
- **My recommendation**: start with a hand-drawn sketch portrait (no rights risk, fits the layered look). We can swap in a licensed photo later if you get one.

## Technical details

- Rewrite `src/routes/live.tsx` and its own stylesheet. Use CSS sticky stacking with scroll-driven transforms (one pure progress function, with tests). Keep motion fixed for reduced-motion users.
- Reuse the existing signup server function, `liveSource()`, owner alerts and Kit sync.
- Add a `live_footer_open` event to `site_events` with the chapter id and scroll percentage.
- Preload the portrait, sketch and textures before the page appears.
- Update the page title and meta tags. Do not archive the old /live unless you ask.
