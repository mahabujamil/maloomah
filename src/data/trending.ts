// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-11-29';

export const TRENDING: string[] = [
  'school-radio-about-water',
  'planet-mars-facts',
  'science-quiz-questions-and-answers',
  'seven-wonders-of-the-ancient-world',
  'essay-about-the-teacher',
  'parts-of-a-cell',
  'who-is-ibn-al-nafis',
  'facts-about-bees',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
