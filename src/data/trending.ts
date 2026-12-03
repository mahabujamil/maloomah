// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-12-03';

export const TRENDING: string[] = [
  'who-invented-the-computer',
  'winter-solstice',
  'essay-about-father',
  'school-radio-about-trustworthiness',
  'five-senses',
  'essay-about-petra',
  'school-radio-about-cooperation',
  'largest-desert-in-the-world',
  'essay-about-cleanliness',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
