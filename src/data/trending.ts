// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-12-18';

export const TRENDING: string[] = [
  'school-radio-about-saving-electricity',
  'human-urinary-system',
  'who-is-al-idrisi',
  'what-is-gravity',
  'school-radio-about-patience',
  'essay-about-new-year',
  'how-do-volcanoes-form',
  'who-invented-the-telescope',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
