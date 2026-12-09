// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-12-09';

export const TRENDING: string[] = [
  'school-radio-about-exams',
  'essay-about-cooperation',
  'what-is-recycling',
  'essay-about-sports',
  'blood-types',
  'who-is-jabir-ibn-hayyan',
  'school-radio-about-honoring-parents',
  'frog-life-cycle',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
