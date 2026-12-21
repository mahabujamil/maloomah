// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-12-21';

export const TRENDING: string[] = [
  'school-radio-about-respect',
  'difference-between-solar-and-lunar-eclipse',
  'how-many-teeth-in-the-human-body',
  'what-is-biodiversity',
  'who-is-albert-einstein',
  'essay-about-trees',
  'planet-jupiter-facts',
  'rosetta-stone',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
