# /live: two facts that belong together

The cards, motion, footer bar and signup stay the same. Only the words change, plus a small handwritten footnote treatment. The current page is saved as V2 in Version history.

## Copy, card by card

**1. Opening**
- Headline: "Two facts you've *never heard together.*"
- Answer: "But I think they should be."
- Follow-up: "Ready?"

**2. Fact one (replaces the Steve Jobs card: same layout, no portrait)**
- Small kicker: "Fact #1"
- Big quote: "You're a spiritual being having a human experience.*"
- Footnote at the bottom of the card, in Mystic's handwriting font with a tiny signature flourish:
  "*If you don't believe this, you're probably not on my website. –Mystic"

**3. Fact two (replaces the Apple card)**
- Kicker: "Fact #2"
- Statement: "If you want to be more successful,"
- Strong line: "you need to understand *marketing.*"

**4. Putting them together (replaces "table stakes")**
- Kicker: "Now put them together"
- Title: "Spiritual beings *need marketing too.*"
- Body: "Your gifts can't help people who never hear about them."

**5. The usual way (the drifting cards stay)**
- Cards: Funnels. Algorithms. Hooks. Hustle. Ad spend. Posting schedules.
- Body: "That's how marketing is usually taught."
- Title: "But you're a spiritual being. *Market like one.*"

**6. Hi, I'm Mystic**
- "Over 25 years as a designer, I art directed ad campaigns that reached global audiences and designed apps used by millions. I've taught my approach at Stanford University. And I learned that the best marketing doesn't feel like marketing. It feels like *you.*"
- Strong line: "Now I want to teach it to you."

**7. The call**
- Kicker: "Free live call · Mon, Nov 9, 10am PST"
- Title: "Marketing for *starseeds.*"
- 01 Bring what you offer. Your work, your service, your gift.
- 02 Learn The Mystic Method. Marketing that's true to who you are.
- 03 Reach the right people. Leave with an aligned next step.
- Closing: "Ever thought about creating your own app? Today, it's easier than ever." (link stays)

**Footer bar:** "Learn more" stays. Search and share title: "Marketing for starseeds."

## Technical details
- In `src/routes/live.tsx`, swap the copy for all seven cards. Keep the chapter ids so tracking stays continuous.
- Remove the Jobs portrait from card 2 and add a `.ls-footnote` style (Caveat, small, pink signature) in `src/live.css`.
- In `src/lib/live-story.ts`, replace the quote and element constants, and update the tests.
- Freeze the current page at `/live/v2` and add V3 to `/live/history`. Update the roadmap and the memory note.
- Check the result on phone and desktop. On phone, confirm the footnote clears the footer bar.
