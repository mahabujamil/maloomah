// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-12-11';

export const TRENDING: string[] = [
  'meteor-showers',
  'how-do-earthquakes-happen',
  'school-radio-about-traffic-safety',
  'school-radio-about-friendship',
  'industrial-revolution',
  'essay-about-volunteering',
  'school-radio-about-exams',
  'essay-about-cooperation',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
