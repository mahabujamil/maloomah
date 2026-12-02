// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-12-02';

export const TRENDING: string[] = [
  'school-radio-about-trustworthiness',
  'five-senses',
  'essay-about-petra',
  'school-radio-about-cooperation',
  'largest-desert-in-the-world',
  'essay-about-cleanliness',
  'school-radio-about-sports',
  'why-do-birds-migrate',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
