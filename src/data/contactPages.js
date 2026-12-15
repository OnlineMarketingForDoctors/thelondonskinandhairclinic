// The "Contact" pages, in menu order. Used by the shared info-page layout for
// its page bar and by the header dropdown.
export const PABAU = 'https://partner.pabau.com/online-bookings/LSAH?category=88152&location=3721';

export const contactPages = [
  { slug: 'book-online', label: 'Book a consultation', short: 'Book online' },
  { slug: 'contact-our-clinic', label: 'Find us', short: 'Find us' },
  { slug: 'feedback', label: 'Feedback and complaints', short: 'Feedback' },
  { slug: 'media', label: 'Media', short: 'Media' },
  { slug: 'recruitment', label: 'Recruitment', short: 'Recruitment' },
].map((p) => ({ ...p, href: `/${p.slug}/` }));
