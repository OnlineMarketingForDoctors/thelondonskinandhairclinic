// Alopecia areata: copy kept from the live page (thelondonskinandhairclinic.com/alopecia-areata/)
// with light grammar fixes (including the hero points: "steroid injections" and "tofacitinib").
const OLD = 'https://thelondonskinandhairclinic.com';

export default {
  slug: 'alopecia-areata',
  name: 'Alopecia Areata',
  title: 'Alopecia Areata | Hair Loss Dermatologist London | The London Skin and Hair Clinic',
  description: 'Alopecia areata diagnosis and treatment by consultant dermatologists in London: causes, who is at risk, symptoms, diagnosis, steroid injections, DCP and JAK inhibitor treatment.',
  hero: { image: '/images/ai/alopecia-areata-hero.webp', pos: '70% 40%' },
  lede: 'Alopecia areata is an autoimmune condition that causes patchy hair loss on the scalp and other areas of the body.',
  bullets: [
    "Alopecia areata is an autoimmune condition where the body's immune system attacks the hair follicles",
    'It can affect any hair on the body, so patients may notice hair loss from the eyebrows or eyelashes, patchy hair loss in the beard, or hair loss from the body',
    'Treatment may include steroid injections',
    'Biologic treatment with the JAK inhibitor tofacitinib can be very effective',
  ],
  sections: [
    ['overview', 'Overview'],
    ['causes', 'Causes'],
    ['risk', 'Who is at risk?'],
    ['symptoms', 'Symptoms'],
    ['images', 'Images'],
    ['diagnosis', 'Diagnosis'],
    ['treatment', 'Treatment'],
    ['video', 'Video'],
    ['faqs', 'FAQs'],
  ],
  links: {
    eczema: `${OLD}/eczema-and-dermatitis/`,
    biopsy: `${OLD}/scalp-biopsy/`,
    dcp: `${OLD}/dcp-treatment-for-alopecia-areata/`,
    steroid: `${OLD}/steroid-injections/`,
    jak: `${OLD}/jak-inhibitor-biologics-for-alopecia-areata/`,
    guide: `${OLD}/how-does-a-dermatologist-treat-alopecia-areata/`,
  },
  video: { id: '9B2h_bTteAk', title: 'Alopecia areata explained by a consultant dermatologist' },
  faqs: [
    { q: 'Can alopecia areata affect the beard?', a: 'Yes, alopecia areata can affect the beard, causing smooth, round patches of hair loss. It can also affect the eyebrows, eyelashes and body hair. Beard patches often regrow but can come back. A dermatologist can confirm the diagnosis and discuss treatment if the patches are spreading.' },
    { q: 'Is alopecia areata an autoimmune condition?', a: 'Yes, alopecia areata is an autoimmune condition. The immune system attacks the hair follicles, which stops hair growing but does not usually destroy the follicles. This is why hair can grow back. It is more common in people with other autoimmune conditions or a family history of them.' },
    { q: 'Can children get alopecia areata?', a: 'Yes, children can get alopecia areata. It often starts in childhood or early adulthood. Parents may notice round bald patches on the scalp. Our dermatologists who see children can confirm the diagnosis, check for other causes and discuss whether treatment is needed.' },
    { q: 'How can I cover bald patches from alopecia areata?', a: 'Many people cover bald patches with hairstyles, hats, scarves or hair fibres. Some choose wigs or hairpieces. Eyebrow pencils or semi-permanent make-up can help with eyebrow loss. Charities such as Alopecia UK offer practical advice and support. A dermatologist can also discuss treatments that may help regrowth.' },
    { q: 'Can steroid injections help alopecia areata?', a: 'Yes, steroid injections are a common treatment for small patches of alopecia areata. A small amount of steroid is injected into the bald patch. This calms the immune reaction and can help the hair regrow. Treatment is usually repeated every six to eight weeks if needed. Our <a href="{steroid}">steroid injections page</a> explains what is involved.' },
    { q: 'What are JAK inhibitors for alopecia areata?', a: 'JAK inhibitors are a newer group of medicines for alopecia areata. They act on the immune signals that attack the hair follicles. They may be considered for some people with severe or widespread hair loss. Treatment needs careful assessment and monitoring by a dermatologist. Our page on <a href="{jak}">JAK inhibitor treatment for alopecia areata</a> explains who it may suit.' },
    { q: 'Where can I see an alopecia areata specialist in London?', a: 'You can see a consultant dermatologist about alopecia areata at our clinic at 233 High Holborn, next to Holborn station. Hair loss consultations include a scalp examination and photographs to track progress. No GP referral is needed. Our guide on <a href="{guide}">how a dermatologist treats alopecia areata</a> explains more.' },
  ],
};
