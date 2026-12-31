// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-12-31';

export const TRENDING: string[] = [
  'types-of-climate',
  'house-of-wisdom',
  'who-invented-the-microscope',
  'parts-of-the-ear',
  'who-is-marie-curie',
  'essay-about-work',
  'school-radio-about-diligence',
  'planet-saturn-facts',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
