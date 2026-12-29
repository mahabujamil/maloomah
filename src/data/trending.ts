// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-12-29';

export const TRENDING: string[] = [
  'school-radio-about-diligence',
  'planet-saturn-facts',
  'camel-facts',
  'types-of-rocks',
  'endangered-animals',
  'essay-about-patience',
  'school-radio-about-international-day-of-education',
  'parts-of-the-eye',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
