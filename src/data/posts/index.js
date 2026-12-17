// Blog posts rebuilt on the new site. Each lives at /<slug>/ (the same URL
// as on the old site). The article body is in src/data/posts/<slug>.html;
// FAQs, the closing call to action and the author note are structured here
// so the template can style them.
import sebKeratoses from './seborrhoeic-keratoses-and-age-spots-harmless-growths-or-something-to-check.html?raw';

export const posts = [
  {
    slug: 'seborrhoeic-keratoses-and-age-spots-harmless-growths-or-something-to-check',
    title: 'Seborrhoeic Keratoses and Age Spots: Harmless Growths or Something to Check?',
    description: 'What seborrhoeic keratoses (age spots) are, how to tell them from a mole or skin cancer, how they can be removed, and when to have a spot checked by a dermatologist.',
    date: '2026-12-16',
    category: 'Seborrhoeic keratoses',
    author: 'dermatologist-dr-martin-wade',
    image: '/images/ai/blog-seborrhoeic-keratoses.webp',
    alt: "A dermatologist examining age spots on an older woman's shoulder",
    body: sebKeratoses,
    faqs: [
      { q: 'Are seborrhoeic keratoses dangerous?', a: ['No. Seborrhoeic keratoses are benign (non-cancerous) growths, and do not turn into skin cancer. The main reason to have one looked at is to confirm that it is a seborrhoeic keratosis, or occasionally because it has become sore or catches on things.'] },
      { q: 'Can seborrhoeic keratoses be prevented?', a: ['Not really. Seborrhoeic keratoses are largely down to age and genetics, rather than anything you have done or can avoid.', 'Protecting your skin from the sun is a healthy habit in many ways, and can slow other signs of ageing, but it will not reliably stop seborrhoeic keratoses from appearing.'] },
      { q: 'Will a removed seborrhoeic keratosis grow back?', a: ['A growth that has been properly removed does not usually return in the same spot. However, it is common to develop new ones elsewhere over time, simply because the tendency to form them is still there.'] },
      { q: 'Should I worry about a spot that has suddenly appeared?', a: ['A single new growth is usually nothing to worry about, but anything that is changing quickly, bleeding, or looks unusual is worth getting checked, as is a sudden crop of many new spots. If in doubt, have it seen as it could prevent much more serious problems down the line.'] },
    ],
    cta: {
      title: 'Arrange an expert consultation',
      text: 'If you have a spot you would like checked, or one you would like removed, our team can help. Our consultant dermatologists offer thorough, evidence-based assessment and treatment, with reassurance where it is due and prompt action where it is needed.',
    },
    authorNote: 'Australian-trained and registered with the General Medical Council on the Specialist Register for Dermatology, Dr Wade specialises in skin cancer, hair loss and scalp conditions, and acne.',
  },
];

export const postHref = (slug) => `/${slug}/`;
// Old-site URLs of posts that now have a page here, so blog listings can link to them
export const builtPostUrls = new Map(posts.map((p) => [`https://thelondonskinandhairclinic.com/${p.slug}/`, postHref(p.slug)]));
