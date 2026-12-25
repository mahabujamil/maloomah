// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-12-25';

export const TRENDING: string[] = [
  'what-is-a-comet',
  'who-invented-the-television',
  'largest-country-in-the-world',
  'silk-road',
  'how-does-sound-travel',
  'essay-about-the-environment',
  'who-invented-the-radio',
  'animal-adaptations',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
