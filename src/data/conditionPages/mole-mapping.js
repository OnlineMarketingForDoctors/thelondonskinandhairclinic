// Mole checks (URL stays /mole-mapping/): copy kept from the live page (thelondonskinandhairclinic.com/mole-mapping/)
// with light grammar fixes. The guide price is updated from £285 to the current £300.
const OLD = 'https://thelondonskinandhairclinic.com';

export default {
  slug: 'mole-mapping',
  name: 'Mole Checks',
  crumb: ['Treatments', '/dermatology-treatments/'],
  title: 'Mole Checks London | Dermatologist Skin Cancer Checks | The London Skin and Hair Clinic',
  description: 'Mole checks and skin cancer screening in London by consultant dermatologists using a dermatoscope: what is involved, aftercare, cost and how to prepare.',
  hero: { image: '/images/ai/mole-mapping-hero.webp', pos: '70% 35%' },
  lede: 'Mole checks are a painless procedure in which a dermatologist examines the skin using a dermatoscope (a specialised magnifying device) to identify moles or lesions that may need monitoring.',
  bullets: [
    'A dermatoscope is used by a dermatologist to examine moles as part of an overall skin cancer check',
    'Mole checks are recommended if you have noticed a change in the size, shape, colour or texture of a mole',
    'Where a mole appears suspicious, a dermatologist may recommend a biopsy',
    'Patients with a history of skin cancer may be advised to return for annual skin checks',
  ],
  sections: [
    ['overview', 'Overview'],
    ['what-is-it', 'What is it?'],
    ['whats-involved', "What's involved"],
    ['risks', 'Risks'],
    ['aftercare', 'Aftercare'],
    ['cost', 'Cost'],
    ['preparation', 'Preparation'],
  ],
  closingTitle: 'Book a mole check with a consultant dermatologist',
  links: {
    moles: `${OLD}/moles/`,
    skinCancer: `${OLD}/skin-cancer/`,
    biopsy: `${OLD}/skin-biopsy/`,
    pdt: `${OLD}/photodynamic-therapy/`,
    surgery: `${OLD}/skin-surgery/`,
    cryo: `${OLD}/cryotherapy/`,
    fees: '/fee-guide/',
  },
};
