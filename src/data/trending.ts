// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2026-12-13';

export const TRENDING: string[] = [
  'how-many-muscles-in-the-human-body',
  'who-invented-paper',
  'essay-about-good-manners',
  'butterfly-life-cycle',
  'school-radio-about-technology',
  'essay-about-health',
  'meteor-showers',
  'how-do-earthquakes-happen',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
