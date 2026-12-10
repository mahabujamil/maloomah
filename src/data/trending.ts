// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-12-10';

export const TRENDING: string[] = [
  'school-radio-about-friendship',
  'industrial-revolution',
  'essay-about-volunteering',
  'school-radio-about-exams',
  'essay-about-cooperation',
  'what-is-recycling',
  'essay-about-sports',
  'blood-types',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
