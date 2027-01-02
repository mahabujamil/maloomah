// «ترند اليوم» — the trending block at the top of the home page.
// Update it every time new trend articles go live: put the newest/hottest slugs first
// (each slug must exist in both languages) and bump TRENDING_UPDATED.
export const TRENDING_UPDATED = '2027-01-02';

export const TRENDING: string[] = [
  'layers-of-the-atmosphere',
  'essay-about-bullying',
  'general-knowledge-questions-for-kids',
  'school-radio-about-optimism',
  'types-of-pollution',
  'what-is-an-atom',
  'types-of-climate',
  'house-of-wisdom',
];

export const isTrending = (slug: string) => TRENDING.includes(slug);
