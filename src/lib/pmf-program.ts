export const PMF_PROGRAM = {
  title: 'Purpose, Motion, Fire',
  membershipMonthlyPrice: 1000,
  workshopsPerModule: 5,
  earlyEnrollmentSupportBefore: '2026-11-09',
  tentative: true,
  calls: { hour: 10, minute: 0, timeZone: 'America/Los_Angeles', flexibleTimes: true, frequency: 'daily', sameMaterialWithinWeek: true, multipleDaysAllowed: true },
  elite: { places: 5, conversationUrl: 'https://form.jotform.com/252987984518075' },
  weeks: [
    { step: 1, date: '2026-11-09', endDate: '2026-11-14', title: 'Creativity', price: 500, energy: '**What’s possible for you, or your company’s, next chapter?**\n\nBy the end of this lesson, you’ll have a clear and inspired vision for where you’re going, with the clarity to start taking more ambitious action.', skills: ['Branding', 'Marketing'] },
    { step: 2, date: '2026-11-16', endDate: '2026-11-21', title: 'Communication', price: 500, energy: 'By the end of this lesson, you’ll be clear on the road ahead and realize that you have **many more options** than you’d previously considered.', skills: ['Creativity', 'Product development'] },
    { step: 3, date: '2026-11-23', endDate: '2026-11-28', title: 'Empathy', price: 500, energy: 'By the end of this lesson, you’ll understand how your customers or patrons feel when they interact with your brand, and how to take them on a journey that transforms them.\n\n>>This lesson is experiential and features a **group breathwork session**, facilitated by a trauma-informed certified breathwork facilitator, where you’ll gain powerful tools for moving through the emotional barriers that affect all of us, and learn how to consistently plug into the emotions that fuel you in doing your best work.', skills: ['Customer research', 'UX design'] },
    { step: 4, date: '2026-11-30', endDate: '2026-12-05', title: 'Prioritization', price: 500, energy: 'In this lesson, you’ll learn a system for **directing your fire towards your most meaningful goals** and effectively utilizing limited resources to achieve greater success than you achieved earlier in your career—with less effort.', skills: ['Planning', 'Prioritization'] },
    { step: 5, date: '2026-12-07', endDate: '2026-12-12', title: 'Confidence', price: 500, energy: 'After this lesson, you’ll understand the factors that lead to your own unique flavor of creative confidence.\n\n>>This lesson includes **hypnotherapy**—with a clinical board-certified hypnotherapist—and take-home tracks to support you achieving greater success with less worry.', skills: ['Joy', 'Assertiveness'] },
  ],
} as const;
export const MEMBERSHIP_SUBSCRIBE_URL = 'https://midlifemystic.substack.com/subscribe';
export const PMF_SKILL_DETAILS: Record<string, { title: string; body: string }> = {
  Branding: { title: 'Branding', body: 'I’ll draw on two decades of working on some of the world’s biggest brands to help you learn how to make your work appeal to the right audience.' },
  Marketing: { title: 'Marketing', body: 'I’ll help you learn how to position yourself and shape your messaging to speak to the people who value you most.' },
  Creativity: { title: 'Creativity', body: 'I’ll draw on my experience in innumerable ad agency brainstorms and becoming a named inventor on over 100 patents to help you learn how to tap greater creativity to inform the path you’ll walk toward your goals.' },
  'Product development': { title: 'Product Development', body: 'I’ll draw on the years I spent shaping a product experience that reached over 50 million customers to help you see what you offer through the lens of product development—whether you design physical products or are an artist. Thinking about your work through this lens will empower you to create ever greater value and impact.' },
  'Customer research': { title: 'Customer Research', body: 'I’ll help you learn how to do customer research on a shoestring budget, understand how your work is actually being received, and turn those insights into meaningful action.' },
  'UX design': { title: 'UX Design', body: 'I spent the last 15 years of my design career as a user experience designer, shaping experiences that reached millions of customers around the world. I’ll teach you how to create transformative experiences that change lives…including your own.' },
  Planning: { title: 'Planning', body: 'I’ll help you learn to identify the signals that tell you what to move on now, what to keep warm for later, and what to put in the backlog.' },
  Prioritization: { title: 'Prioritization', body: 'I’ll draw on over a decade of leading creative teams to help you learn the art of prioritizing—what to focus on, when.' },
  Joy: { title: 'Joy', body: 'You’ll learn how to follow your bliss toward the outcomes you desire.' },
  Assertiveness: { title: 'Assertiveness', body: 'You’ll learn that swagger is a choice, and you’ll be empowered to choose it when you need to.' },
};
export function pmfModuleTotal(selected: readonly number[]) {
  return PMF_PROGRAM.weeks.reduce((total, module) => total + (selected.includes(module.step) ? module.price : 0), 0);
}
export function pmfWeekDate(date: string) {
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`));
}
export function pmfWeekRange(start: string, end: string) {
  const a = new Date(`${start}T12:00:00Z`);
  const b = new Date(`${end}T12:00:00Z`);
  const month = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });
  if (a.getUTCMonth() === b.getUTCMonth()) return `${month.format(a)} ${a.getUTCDate()}–${b.getUTCDate()}`;
  return `${pmfWeekDate(start)}–${pmfWeekDate(end)}`;
}
/** Standalone course pricing: full price, with a pre-order price for individual purchases. */
export const PMF_COURSE_FULL_PRICE = 1000;
export const PMF_COURSE_PREORDER_PRICE = 500;
/** What a curious reader might be thinking as they weigh each course. */
export const PMF_COURSE_THOUGHTS: Record<number, string> = {
  1: 'Hmm… I haven’t let myself dream this big in years.',
  2: 'Okay, this is the one for how I talk about my work.',
  3: 'Breathwork for business? I’m intrigued.',
  4: 'Less than half the work? Tell me more.',
  5: 'Swagger as a choice. I need that.',
};
export const PMF_BONUS_DEADLINE_LABEL = 'Ends November 2nd, or when spots run out';
/** Future lessons shown on /pmf, most requested by the community. */
export const PMF_FUTURE_COURSES = ['Transcending midlife', 'Business strategy in the creator economy', 'The modern office worker’s guide to spiritual awakening', 'How to master your energy', 'How to follow your bliss and have it pay the bills'] as const;
export const PMF_BONUSES = [
  { title: 'A 25-minute private session with Mystic', value: 2500 },
  { title: 'A detailed Human Design chart reading with a certified analyst', value: 500, info: 'Your detailed chart reading maps your unique energetic blueprint—how you’re designed to make decisions, focus your energy and connect with others. You’ll leave clearer than you’ve ever been on how to master your energy and your focus.\n\nAnd you’ll have opportunities to implement the insights gained throughout all of our lessons.' },
  { title: 'A private breathwork session with a certified breathwork facilitator', value: 500, info: 'Lesson 3 features a group breathwork session. You’ll also receive a private two-hour virtual breathwork session tailored to your specific needs.\n\nBreathwork is a safe, effective practice that utilizes specific breathing techniques to release stored emotions and optimize your physiology.' },
] as const;
export const pmfBonusValue = () => PMF_BONUSES.reduce((sum, bonus) => sum + bonus.value, 0);
export function pmfCartTotals(selected: readonly number[]) {
  const steps = PMF_PROGRAM.weeks.map(week => week.step).filter(step => selected.includes(step));
  return { count: steps.length, full: steps.length * PMF_COURSE_FULL_PRICE, preorder: steps.length * PMF_COURSE_PREORDER_PRICE };
}
