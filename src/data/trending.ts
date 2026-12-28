// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-12-28';

export const TRENDING: string[] = [
  'types-of-rocks',
  'endangered-animals',
  'essay-about-patience',
  'school-radio-about-international-day-of-education',
  'parts-of-the-eye',
  'andalusian-civilization',
  'who-invented-braille',
  'what-are-mammals',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
