// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-12-07';

export const TRENDING: string[] = [
  'school-radio-about-honoring-parents',
  'frog-life-cycle',
  'who-invented-the-camera',
  'school-radio-about-human-rights',
  'longitude-and-latitude-lines',
  'essay-about-aqaba',
  'school-radio-about-my-school',
  'phoenician-civilization',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
