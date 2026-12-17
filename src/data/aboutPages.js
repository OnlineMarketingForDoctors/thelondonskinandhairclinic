// The "About" pages, in menu order. Patient reviews lives in the Contact
// section (/feedback/) but is listed here too, as on the live site's menu.
export const aboutPages = [
  { slug: 'our-vision-mission-and-values', label: 'Our vision, mission and values', short: 'Our values' },
  { slug: 'news', label: 'News', short: 'News' },
  { slug: 'feedback', label: 'Patient reviews', short: 'Patient reviews' },
  { slug: 'for-gps-and-specialists', label: 'For GPs and referrers', short: 'For GPs' },
  { slug: 'gp-education', label: 'GP education', short: 'GP education' },
  { slug: 'for-registrars', label: 'For registrars', short: 'For registrars' },
  { slug: 'privacy-policy', label: 'Privacy policy', short: 'Privacy' },
  { slug: 'cma-2014-order', label: 'CMA 2014 Order', short: 'CMA 2014 Order' },
].map((p) => ({ ...p, href: `/${p.slug}/` }));
