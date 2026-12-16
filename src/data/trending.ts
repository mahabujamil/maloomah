// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-12-16';

export const TRENDING: string[] = [
  'how-do-volcanoes-form',
  'who-invented-the-telescope',
  'animal-hibernation',
  'roman-civilization',
  'who-is-al-biruni',
  'school-radio-about-discipline',
  'states-of-matter',
  'what-is-desertification',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
