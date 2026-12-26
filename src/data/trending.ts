// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-12-26';

export const TRENDING: string[] = [
  'who-invented-braille',
  'what-are-mammals',
  'essay-about-tolerance',
  'what-is-a-comet',
  'who-invented-the-television',
  'largest-country-in-the-world',
  'silk-road',
  'how-does-sound-travel',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
