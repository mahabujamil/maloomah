// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-12-27';

export const TRENDING: string[] = [
  'school-radio-about-international-day-of-education',
  'parts-of-the-eye',
  'andalusian-civilization',
  'who-invented-braille',
  'what-are-mammals',
  'essay-about-tolerance',
  'what-is-a-comet',
  'who-invented-the-television',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
