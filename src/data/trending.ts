// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-12-19';

export const TRENDING: string[] = [
  'planet-jupiter-facts',
  'rosetta-stone',
  'essay-about-ambition',
  'school-radio-about-saving-electricity',
  'human-urinary-system',
  'who-is-al-idrisi',
  'what-is-gravity',
  'school-radio-about-patience',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
