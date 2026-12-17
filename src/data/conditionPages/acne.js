// Acne: copy kept from the live page (thelondonskinandhairclinic.com/dermatology-conditions-acne/)
// with light grammar fixes. Kleresca and dermal filler are left out, as the clinic asked.
const OLD = 'https://thelondonskinandhairclinic.com';

export default {
  slug: 'dermatology-conditions-acne',
  name: 'Acne',
  title: 'Acne Treatment London | Consultant Dermatologists | The London Skin and Hair Clinic',
  description: 'Acne diagnosis and treatment by consultant dermatologists in London. Causes, symptoms, diagnosis and treatment options for teenage and adult acne, and how to reduce the risk of scarring.',
  hero: { image: '/images/ai/acne-hero.webp', pos: '70% 35%' },
  lede: 'Acne is a common skin condition that causes spots, blackheads and inflamed lesions, typically affecting the face, chest and back. It often develops during adolescence but can persist into adulthood or occur later in life.',
  bullets: [
    'Acne can affect adults as well as teenagers',
    'Early treatment of acne results in less scarring',
    'A dermatologist can prescribe a broader range of treatments than a GP',
    'While oral isotretinoin can be very effective, there are many alternatives for people who do not wish to take it',
  ],
  sections: [
    ['overview', 'Overview'],
    ['causes', 'Causes'],
    ['symptoms', 'Symptoms'],
    ['images', 'Images'],
    ['diagnosis', 'Diagnosis'],
    ['treatment', 'Treatment'],
    ['faqs', 'FAQs'],
  ],
  links: {
    treatment: `${OLD}/acne-treatment/`,
    isotretinoin: `${OLD}/isotretinoin-acne-treatment-roaccutane/`,
    adultAcne: `${OLD}/managing-adult-breakouts-how-to-control-and-prevent-hormonal-acne/`,
    scars: `${OLD}/how-long-does-it-take-for-acne-scars-to-fade/`,
  },
  faqs: [
    { q: 'At what age is acne usually at its worst?', a: 'Acne is usually at its worst in the teenage years. Hormone changes at this age increase oil production in the skin. It often settles by the early to mid twenties. However, it can carry on into adulthood or start later in life, especially in women. If acne is severe or leaving marks, it is worth seeing one of our dermatologists.' },
    { q: 'How long does teenage acne usually last?', a: 'Teenage acne often lasts several years, and many people find it improves by their early twenties. How long it lasts is hard to predict. Treatment can control spots and lower the risk of scarring in the meantime. If acne is severe or affecting your child’s confidence, our dermatologists who see children can help.' },
    { q: 'Can adults get acne for the first time?', a: 'Yes, adults can get acne for the first time, often in their twenties, thirties or forties. <a href="{adultAcne}">Adult-onset acne</a> is more common in women. It tends to appear around the jawline and chin. Hormone changes, some medicines and some skincare or make-up products can play a part. A dermatologist can look for the cause and suggest treatment.' },
    { q: 'Do acne scars fade on their own over time?', a: 'Red or dark marks left after spots often fade on their own over several months. True acne scars, such as pitted or raised scars, are usually permanent without treatment. Our guide on <a href="{scars}">how acne scars fade</a> explains the difference and what to expect. Controlling active acne early is the best way to reduce the chance of new scars forming.' },
    { q: 'What is hormonal acne in adults?', a: 'Hormonal acne is a common term for acne that is influenced by hormone changes, often in adult women. It tends to appear around the jawline, chin and lower face and may flare around periods. It is not a separate medical diagnosis, but recognising the pattern helps a dermatologist choose suitable treatment. Our <a href="{adultAcne}">guide to managing hormonal acne</a> explains more.' },
    { q: 'What makes cystic acne different from ordinary spots?', a: 'Cystic acne causes large, deep, painful lumps under the skin, rather than surface spots. These lumps are more likely to leave scars. Pharmacy products are not usually strong enough to treat them. A dermatologist can recommend <a href="{treatment}">stronger treatments</a> to bring cystic acne under control and lower the risk of scarring.' },
    { q: 'Why does acne sometimes appear on the back?', a: 'Acne appears on the back because the skin there has many oil glands, just like the face. Sweat, tight clothing and friction from bags or sports kit can make back acne worse. Back acne can be stubborn and may need different treatment from facial acne. A dermatologist can advise on options if pharmacy washes and creams have not helped.' },
    { q: 'Is acne caused by poor hygiene?', a: 'No, acne is not caused by poor hygiene or being dirty. It develops when hair follicles become blocked with oil and skin cells, and hormones and genetics play a large part. Scrubbing the skin hard or washing too often can actually irritate it and make acne look worse. Gentle cleansing twice a day is usually enough.' },
    { q: 'When should someone see a dermatologist about acne?', a: 'See a dermatologist if acne has not improved after a few months of pharmacy treatment. You should also seek help if your acne is painful or cystic, or if it is leaving scars or dark marks. Acne that affects your confidence or mood is worth treating too. A dermatologist can prescribe a wider range of <a href="{treatment}">acne treatments</a>.' },
    { q: 'Can young children get acne?', a: 'Yes, young children can get acne, although it is less common before puberty. Babies sometimes have spots in their first weeks, which usually clear on their own. Acne in children aged about one to seven is unusual. It can occasionally be linked to a hormone problem, so it is worth having it checked by our dermatologists who see children.' },
  ],
};
