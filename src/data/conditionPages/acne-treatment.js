// Acne treatment: copy kept from the live page (thelondonskinandhairclinic.com/acne-treatment/)
// with light grammar fixes. Kleresca is left out and London Real Skin is not named,
// as the clinic asked; acne scar treatment is described as our cosmetic dermatology service.
const OLD = 'https://thelondonskinandhairclinic.com';

export default {
  slug: 'acne-treatment',
  name: 'Acne Treatment',
  crumb: ['Treatments', '/dermatology-treatments/'],
  title: 'Acne Treatment London | Private Dermatologists | The London Skin and Hair Clinic',
  description: 'Private acne treatment in London with consultant dermatologists: personalised treatment plans, prescription creams and tablets, isotretinoin (Roaccutane), aftercare, costs and FAQs.',
  hero: { image: '/images/ai/acne-treatment-hero.webp', pos: '75% 35%' },
  lede: 'At The London Skin and Hair Clinic we are experienced in treating all forms of acne, including adult acne and acne vulgaris. Our dermatologists provide personalised acne treatment plans based on the type and severity of acne, helping patients achieve clearer skin through evidence-based medical therapies.',
  bullets: [
    'A private dermatologist can offer a broader range of treatment for acne than a GP or the NHS',
    'Treatment for acne scars, including medical peels, microneedling and laser resurfacing, is available through our cosmetic dermatology department',
    'Our dermatologists will recommend skincare to support your acne treatment',
    'Blood tests may be required to support some treatment options',
  ],
  sections: [
    ['overview', 'Overview'],
    ['what-is-it', 'What is it?'],
    ['treatment-options', 'Treatment options'],
    ['risks', 'Risks'],
    ['aftercare', 'Aftercare'],
    ['cost', 'Cost'],
    ['video', 'Video'],
    ['faqs', 'FAQs'],
  ],
  closingTitle: 'Start your acne treatment with a consultant dermatologist',
  faqLede: 'Answers to the questions our dermatologists are asked most about treating acne.',
  links: {
    acne: '/dermatology-conditions-acne/',
    isotretinoin: `${OLD}/isotretinoin-acne-treatment-roaccutane/`,
    scars: `${OLD}/how-long-does-it-take-for-acne-scars-to-fade/`,
    insured: '/insured-patient-guide/',
    find: '/find-a-dermatologist/',
    fees: '/fee-guide/',
  },
  video: { id: 'j5ev_0A15vw', title: 'Acne treatment explained by a consultant dermatologist' },
  faqs: [
    { q: 'How does a dermatologist choose the right acne treatment?', a: 'A dermatologist chooses acne treatment after assessing the type and severity of your acne and any scarring. They also consider your skin type, medical history and previous treatments. Hormonal factors and lifestyle may be discussed too. Treatment is then tailored to you and reviewed at follow-up appointments.' },
    { q: 'How long does acne treatment take to show results?', a: 'Most acne treatments take several weeks to start working. It is common to wait two to three months before judging whether a treatment is helping. Skin can sometimes look slightly worse at first. Your dermatologist will review your progress and adjust treatment if needed.' },
    { q: 'Can acne be treated during pregnancy?', a: 'Some acne treatments are not safe during pregnancy. Tell your dermatologist if you are pregnant, trying to conceive or breastfeeding. Some treatments applied to the skin may still be suitable. Your dermatologist can advise on which options are safe for you.' },
    { q: 'Can acne scarring be treated at the same time as active acne?', a: 'Active acne is usually brought under control first, because new spots can cause new scars. Some scar treatments can be planned once acne is settled. Our cosmetic dermatology service treats acne scarring after assessment. Our guide on <a href="{scars}">how acne scars fade</a> explains what to expect over time.' },
    { q: 'Does blue light treatment help acne?', a: 'Blue and red light treatments can help some people with mild to moderate acne, usually alongside other treatment. Results vary between people. A dermatologist will advise whether light treatment is suitable for you.' },
    { q: 'Is isotretinoin the only option for severe acne?', a: 'No, isotretinoin is not the only option for severe acne. Other treatments, including tablets, creams and light-based treatments, may be considered. The right choice depends on your skin and medical history. Our <a href="{isotretinoin}">isotretinoin page</a> explains when this treatment may be considered and the monitoring involved.' },
    { q: 'Do I need a GP referral for private acne treatment?', a: 'No, you do not need a GP referral to book private acne treatment with our dermatologists. If you plan to claim on <a href="{insured}">private medical insurance</a>, check with your insurer first. Many insurers need a GP referral before they will cover the cost.' },
    { q: 'What happens at a first acne consultation?', a: 'At a first acne consultation, a dermatologist will ask about your skin history, previous treatments, medicines and general health. They will also examine your skin, and tests may sometimes be needed. The dermatologist will then explain your options and agree a treatment plan with you.' },
    { q: 'Will private medical insurance cover acne treatment?', a: 'Many private medical insurers cover consultations and treatment for acne, but cover depends on your policy. Check with your insurer before your appointment and get an authorisation code. Cosmetic treatments, such as treatment for acne scarring, are not usually covered. Our <a href="{insured}">insured patient guide</a> explains how billing works.' },
    { q: 'Where can I get private acne treatment in London?', a: 'You can have private acne treatment at our clinic at 233 High Holborn in central London, next to Holborn station. Consultations are with <a href="{find}">consultant dermatologists</a>. Video consultations are also available. No GP referral is needed to book.' },
  ],
};
