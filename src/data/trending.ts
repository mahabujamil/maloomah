// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-12-04';

export const TRENDING: string[] = [
  'school-radio-about-the-homeland',
  'renewable-and-non-renewable-energy',
  'scientists-and-inventors-quiz',
  'who-invented-the-computer',
  'winter-solstice',
  'essay-about-father',
  'school-radio-about-trustworthiness',
  'five-senses',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
