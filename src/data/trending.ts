// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-12-05';

export const TRENDING: string[] = [
  'school-radio-about-my-school',
  'phoenician-civilization',
  'essay-about-jerash',
  'school-radio-about-the-homeland',
  'renewable-and-non-renewable-energy',
  'scientists-and-inventors-quiz',
  'who-invented-the-computer',
  'winter-solstice',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
