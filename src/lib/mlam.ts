import { z } from 'zod';
import { liveEmailSchema } from './live';

export const mlamSignupSchema = z.object({ email: liveEmailSchema, firstName: z.string().trim().max(60).optional(), formId: z.enum(['mlam-enroll', 'mlam-after-testimonials']), source: z.string().max(40).regex(/^[a-z0-9_-]+$/).default('mlam') }).strict();
export const MLAM_START_DATE = '2027-01-11';
export const MLAM_WEEKS = [
  { title: 'Story', step: 'Clarify your destination', follows: 0, headline: 'Learn how to talk about your work effectively, on social media, in ads, and in person.', sub: 'Know who you serve, where you lead them, and how to say it.', summary: 'Get clear on who you’re here to serve, where you’re leading them, and your core message—so that your ideal customers pay attention when they find you.', bullets: ['Learn how the most successful companies identify their most valuable customers, to **help you find more of yours**', 'Get clear—internally—on what you want out of your work, and from **your next level of success**', 'Learn how to **talk about your work confidently** at a dinner table, on social media, with friends and family, and in your marketing materials'], immersive: null },
  { title: 'Valuable Applications', step: 'Visualize the path', follows: 0, headline: 'Find your most valuable opportunities for generating revenue.', sub: 'New ways to earn from your gifts, and sell with integrity.', summary: 'Find the best opportunities for your work to deliver value and generate income, in ways that feel true to you.', bullets: ['Discover creative approaches to **generate revenue with your skills**', 'Learn how to **sell with integrity**', 'Identify the most effective ways to **bring in new business**'], immersive: 'Exploring and Releasing Money Blocks' },
  { title: 'Experience', step: 'Feel the transformation', follows: 0, headline: 'Learn the 5 keys to producing work and messaging that foster transformation.', sub: 'Uncover the change you create, and design for it.', summary: 'Understand what your work really changes for people, and how to design experiences that deliver it.', bullets: ['Harness the power of empathy and use it to **enhance the value of what you offer**', 'Learn the 5 keys to producing **transformational work**', 'Make interactions with your brand, and your work, **memorable and joyful**'], immersive: 'Allowing Abundance' },
  { title: 'Personality', step: 'Follow your strategy', follows: 0, headline: 'Learn to let your intuition guide your work and messaging, instead of formulas and old-school advice.', sub: 'Create, share and sharpen it with live feedback.', summary: 'This week you take action. You create and put out real work shaped by your strategy, with live personal feedback, to attract more of the clients you most want to work with.', bullets: ['Create and share real content or marketing materials, and **receive feedback** to help sharpen them', 'Express what you do in a way that sparks **emotional connection**', 'Develop an instinct for producing **viral social media content** and marketing campaigns—that **promote your work**'], immersive: null },
  { title: 'Embodiment', step: 'Be yourself', follows: 0, headline: 'Learn how to stand out on social media by being yourself.', sub: 'Bring in your purpose and passions, and build a community that belongs.', summary: 'Discover how showing up naturally as who you are can fuel everything you do and expand your reach.', bullets: ['Bring your **deeper purpose** and **spiritual practice** into your work, so it feels like a true extension of you', 'Weave in your **personal passions and interests** in a way that feels natural and draws people closer', 'Turn your audience into a community where **people feel they belong**'], immersive: null },
].map((week, index) => ({ ...week, number: index + 1 }));

export const MLAM_HYPNOSIS = [
  { week: 2, name: 'Lake', title: 'Exploring and Releasing Money Blocks', body: 'A guided hypnotherapy experience with a licensed clinical hypnotherapist.' },
  { week: 3, name: 'River', title: 'A mind ready to dream', body: 'A guided hypnotherapy experience for mental clarity and space for new ideas.' },
] as const;
export const MLAM_HYPNOSIS_ACCESS = { liveSessions: 2, recordings: 2, availableAfterProgram: true } as const;
export const clamp = (value: number) => Math.max(0, Math.min(1, value));
const smooth = (value: number) => { const t = clamp(value); return t * t * (3 - 2 * t); };
/** Cached dimensions and scroll alone determine the card; never sample its transformed bounds. */
export function mlamCardJourney(scroll: number, height: number) {
  const t = scroll / Math.max(1, height);
  // Exit mirrors entry: same travel, easing and rotation, continuing in the same direction.
  // The centered drift spans 2.5 viewports; entry and exit motion are unchanged.
  const entry = smooth(t / .75), exit = smooth((t - 3.25) / .75), travel = clamp((t - .75) / 2.5);
  const offset = (1 - entry) * 1.1 + .06 - travel * .12 - exit * 1.1;
  // Original size at entry/exit; up to 20% larger only through the centered drift.
  const peak = entry * (1 - exit);
  const dark = smooth((t - .6) / .2) * (1 - smooth((t - 3.2) / .2));
  return { offset, rotation: (1 - entry) * -6 + exit * 6, drift: 0, scale: 1 + .2 * peak, dark };
}
/** Split `**phrase**` highlight markers into plain and highlighted runs. */
export function mlamHighlights(text: string) { return text.split('**').map((part, i) => ({ text: part, mark: i % 2 === 1 })).filter(p => p.text); }
/** Each frame gets its full reading travel before the next covers it, in either direction. */
export function mlamWeeksTimeline(scroll: number, height: number, overflows: number[]) {
  const h = Math.max(1, height);
  let start = 0;
  return overflows.map((overflow, index) => {
    const arrival = index === 0 ? 0 : h;
    const entry = index === 0 ? 1 : clamp((scroll - start) / h);
    const read = Math.max(0, Math.min(overflow, scroll - start - arrival - h * .25));
    // A slow content drift through every hold, so a resting frame never feels like the page end.
    const drift = Math.max(0, Math.min(h * 1.25 + overflow, scroll - start - arrival)) * .04;
    start += arrival + h * 1.25 + overflow;
    return { entry, read, drift };
  });
}
/** One deterministic stack: short arrival hold, brief closing hold, then one swipe per final step. */
export function mlamWeekJourney(scroll: number, height: number, overflow: number) {
  const h = Math.max(1, height);
  const readStart = h * 2.25;
  return {
    entry: clamp((scroll - h) / h),
    read: Math.max(0, Math.min(overflow, scroll - readStart)),
    exit: clamp((scroll - readStart - overflow - h * .25) / h),
  };
}
export function mlamFinalWeekJourney(scroll: number, height: number, overflow: number) {
  const h = Math.max(1, height);
  const fourthStart = h * 3.5 + overflow;
  return { fifth: clamp((scroll - fourthStart - h) / h), fourthDrift: clamp((scroll - fourthStart) / h), fifthDrift: clamp((scroll - fourthStart - h * 2) / h) };
}
/** Audience frame: rise in, groups one by one, impact line, then the promise replaces the list. */
export function mlamAudienceJourney(scroll: number, height: number) {
  const t = scroll / Math.max(1, height);
  return {
    enter: smooth(t / .8),
    items: [0, 1, 2].map(i => smooth((t - 1 - i * .35) / .3)),
    impact: smooth((t - 2.05) / .35),
    recede: smooth((t - 2.7) / .4),
    promise: smooth((t - 3) / .4),
    exit: smooth((t - 3.8) / .4),
    drift: clamp((t - .6) / 3.6),
  };
}
export function mlamOpening(scroll: number, height: number) {
  const t = Math.max(0, scroll / Math.max(1, height));
  return { documentExit: clamp((t - .55) / .9), documentScroll: clamp(t / .8), heart: clamp((t - .3) / .85), heartCopy: clamp((t - 1.05) / .6), heartExit: clamp((t - 2.8) / .9), glam: clamp((t - 3.25) / .8) };
}
/** Preserve full logo opacity until the incoming card is 45% into the viewport. */
export function mlamLogoFade(cardTop: number, height: number) {
  return clamp((.55 - cardTop / Math.max(1, height)) / .55);
}
export function mlamWeekLayers(exit: number) { return { thirdVisible: exit < 1 }; }
/** Dim the outgoing fourth frame only after the fifth covers one third. */
export function mlamFourthShade(fifth: number) { return clamp((fifth - 1 / 3) / (2 / 3)); }

export const TEAM_SIZES = ['<5', '5-50', '50-500', '500+'] as const;
export const TEAM_PROGRAMS = ['5 Weeks', '5 Days', '50 Minutes'] as const;
export const teamInquirySchema = z.object({ name: z.string().trim().min(1).max(100), email: liveEmailSchema, companySize: z.enum(TEAM_SIZES), programs: z.array(z.enum(TEAM_PROGRAMS)).min(1).max(3), note: z.string().trim().max(1000).optional(), formId: z.enum(['mlam-team-1', 'mlam-team-2']) }).strict();
