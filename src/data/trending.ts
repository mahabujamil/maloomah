// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-12-23';

export const TRENDING: string[] = [
  'who-invented-the-radio',
  'animal-adaptations',
  'essay-about-family',
  'school-radio-about-new-year',
  'largest-ocean-in-the-world',
  'essay-about-kindness-to-animals',
  'school-radio-about-respect',
  'difference-between-solar-and-lunar-eclipse',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
