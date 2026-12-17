// Content for the homepage. Links point at the current live site until the
// matching pages are rebuilt on the new site.
export const OLD = 'https://thelondonskinandhairclinic.com';
const u = (slug) => `${OLD}/${slug}/`;
// Condition pages rebuilt on this site: links to them stay internal
const BUILT_PAGES = new Set(['dermatology-conditions-acne', 'acne-treatment', 'alopecia-areata', 'balanitis', 'prp-for-hair-loss', 'mole-mapping']);

export const contact = {
  phone: '020 7183 4565',
  phoneHref: 'tel:+442071834565',
  email: 'doctor@LSAH.co.uk',
  address: ['233 High Holborn', 'London', 'WC1V 7DN'],
  hours: [
    ['Monday to Friday', '9:00am to 6:00pm'],
    ['Saturday', '9:30am to 5:00pm'],
  ],
  booking: '/book-online/',
  maps: 'https://www.google.com/maps/search/?api=1&query=The+London+Skin+and+Hair+Clinic+233+High+Holborn+London+WC1V+7DN',
  instagram: 'https://www.instagram.com/thelondonskinandhairclinic/',
  googleReviews: 'https://www.google.com/maps/search/?api=1&query=The+London+Skin+and+Hair+Clinic',
};

// One-line summaries for the Conditions page, condensed from each condition's
// page on the live site.
const CONDITION_DESC = {
  'dermatology-conditions-acne': 'Spots, blackheads and inflamed breakouts on the face, chest or back, in teenagers and adults.',
  'contact-dermatitis': 'Dry, inflamed, irritated skin caused by a reaction to something it has touched.',
  cysts: 'Common, slow-growing lumps beneath the skin, such as epidermoid and pilar cysts.',
  'eczema-and-dermatitis': 'Dry, itchy, inflamed patches of skin that tend to flare up and settle down again.',
  'fungal-skin-infection': 'Infections of the skin, hair or nails, such as athlete’s foot and fungal nail infections.',
  hyperhidrosis: 'Excessive sweating beyond what the body needs to stay cool, in one area or all over.',
  impetigo: 'A contagious bacterial infection of the skin’s surface that causes crusted sores.',
  keloids: 'Raised scars that grow beyond the original wound, after cuts, acne, burns or piercings.',
  melasma: 'Brown, grey or tan patches of darker pigmentation, usually on sun-exposed areas of the face.',
  milia: 'Tiny white or yellowish bumps just beneath the skin, often around the eyes and cheeks.',
  moles: 'Checks for new or changing moles, which are usually harmless but can sometimes signal skin cancer.',
  onycholysis: 'Separation of the nail from the nail bed, starting at the tip of a fingernail or toenail.',
  psoriasis: 'A long-term inflammatory condition that causes red, scaly patches on the skin, scalp and nails.',
  rosacea: 'Facial redness, flushing and visible blood vessels, most often in adults between 30 and 60.',
  scabies: 'An intensely itchy rash caused by tiny mites, spread by close skin-to-skin contact.',
  'skin-cancer': 'Diagnosis of melanoma, basal cell carcinoma and squamous cell carcinoma, where early detection matters.',
  urticaria: 'Hives: raised, itchy welts that appear suddenly and can come and go over hours or days.',
  vitiligo: 'Areas of skin that lose their pigment, leaving pale or white patches.',
  'warts-verrucas': 'Common, non-cancerous growths caused by HPV, usually on the hands and feet.',
  'alopecia-areata': 'An autoimmune condition that causes patchy hair loss on the scalp and elsewhere on the body.',
  'androgenetic-alopecia-female': 'Female pattern hair loss: gradual thinning over the crown and parting.',
  'androgenetic-alopecia-male': 'Male pattern hair loss: a receding hairline and thinning at the crown.',
  'excessive-dandruff': 'Persistent, visible flaking of the scalp, often with itching and irritation.',
  folliculitis: 'Inflamed hair follicles on the scalp, beard area or body.',
  'frontal-fibrosing-alopecia': 'A scarring form of hair loss that gradually moves the hairline and temples back.',
  'lichen-planopilaris': 'Scarring hair loss with redness, scaling and irritation around the hair follicles.',
  'scarring-alopecia': 'A group of conditions that destroy hair follicles and cause permanent hair loss.',
  'seborrhoeic-dermatitis-scalp': 'Redness, flaking and a greasy, yellowish scale on an irritated scalp.',
  'tinea-capitis': 'Scalp ringworm: a fungal infection of the scalp and hair, most common in children.',
  'cradle-cap': 'Scaly, greasy patches on a baby’s scalp in the first few months, which are harmless.',
  'epidermolysis-bullosa': 'A rare inherited condition that makes the skin fragile and prone to blistering.',
  'haemangioma-of-infancy': 'Common vascular birthmarks that grow in early infancy and then slowly shrink.',
  molluscum: 'A common viral infection in children that causes small clusters of raised bumps.',
  balanitis: 'Inflammation of the head of the penis, often with inflammation of the foreskin.',
  'genital-warts': 'Small, fleshy growths in the genital or anal area caused by HPV.',
};

const CONDITIONS_PAGE = '/dermatology-conditions/';

export const conditions = [
  {
    id: 'skin',
    title: 'Skin conditions',
    blurb: 'Rashes, spots, lumps, moles and pigmentation, from first diagnosis to long-term care.',
    intro: 'From acne and eczema to changing moles and skin cancer checks, our consultant dermatologists diagnose and manage conditions of the skin and nails. Most are diagnosed at your first consultation, with tests such as a biopsy arranged in clinic when needed.',
    image: '/images/ai/skin-profile.webp',
    alt: 'Profile of a woman with clear, healthy skin lit against a navy backdrop',
    photo: '/images/photos/dermatoscope-face.webp',
    photoAlt: 'A dermatologist examining a patient’s face through a dermatoscope',
    links: [
      ['Acne', 'dermatology-conditions-acne'], ['Contact Dermatitis', 'contact-dermatitis'], ['Cysts', 'cysts'],
      ['Eczema and Dermatitis', 'eczema-and-dermatitis'], ['Fungal Skin Infection', 'fungal-skin-infection'],
      ['Hyperhidrosis', 'hyperhidrosis'], ['Impetigo', 'impetigo'], ['Keloids', 'keloids'], ['Melasma', 'melasma'],
      ['Milia', 'milia'], ['Moles', 'moles'], ['Onycholysis', 'onycholysis'], ['Psoriasis', 'psoriasis'],
      ['Rosacea', 'rosacea'], ['Scabies', 'scabies'], ['Skin Cancer', 'skin-cancer'], ['Urticaria', 'urticaria'],
      ['Vitiligo', 'vitiligo'], ['Warts and Verrucas', 'warts-verrucas'],
    ],
  },
  {
    id: 'hair',
    title: 'Hair loss and scalp',
    pageTitle: 'Hair loss and scalp conditions',
    blurb: 'Thinning, shedding, patches and an itchy or flaky scalp, assessed by hair specialists.',
    intro: 'Hair loss can be distressing, and the cause is not always obvious. Dermatologists with a special interest in hair examine your scalp, take photographs and arrange tests such as a scalp biopsy where needed. Hair and scalp consultations take place in clinic so your scalp can be examined properly.',
    image: '/images/ai/hair-scalp.webp',
    alt: 'A woman running her fingers through long dark hair, seen from behind',
    photo: '/images/photos/scalp-exam.webp',
    photoAlt: 'A dermatologist examining a patient’s scalp with a dermatoscope',
    links: [
      ['Alopecia Areata', 'alopecia-areata'], ['Androgenetic Alopecia (Female)', 'androgenetic-alopecia-female'],
      ['Androgenetic Alopecia (Male)', 'androgenetic-alopecia-male'], ['Excessive Dandruff', 'excessive-dandruff'],
      ['Folliculitis', 'folliculitis'], ['Frontal Fibrosing Alopecia', 'frontal-fibrosing-alopecia'],
      ['Lichen Planopilaris', 'lichen-planopilaris'], ['Scarring Alopecia', 'scarring-alopecia'],
      ['Seborrhoeic Dermatitis (Scalp)', 'seborrhoeic-dermatitis-scalp'], ['Tinea Capitis', 'tinea-capitis'],
    ],
  },
  {
    id: 'children',
    title: 'Children and babies',
    pageTitle: 'Children’s skin conditions',
    blurb: 'Paediatric dermatology in a calm setting, with a play corner for younger patients.',
    intro: 'Our paediatric dermatologists see babies, children and teenagers. Appointments are unhurried, explanations are pitched for parents and children alike, and younger patients have a play corner while they wait.',
    image: '/images/photos/baby.webp',
    alt: 'A toddler sitting up on the examination couch at the clinic',
    photo: '/images/photos/child-scope.webp',
    photoAlt: 'A dermatologist examining a young boy’s skin with a dermatoscope',
    links: [
      ['Acne', 'dermatology-conditions-acne', 'Teenage breakouts, managed early to clear spots and reduce the risk of scarring.'],
      ['Cradle Cap', 'cradle-cap'],
      ['Eczema and Dermatitis', 'eczema-and-dermatitis', 'Dry, itchy, inflamed skin that is very common in babies and children and tends to flare and settle.'],
      ['Epidermolysis Bullosa', 'epidermolysis-bullosa'], ['Haemangioma of Infancy', 'haemangioma-of-infancy'],
      ['Molluscum', 'molluscum'],
      ['Impetigo', 'impetigo', 'A contagious skin infection that is most common in young children and causes crusted sores.'],
      ['Rosacea', 'rosacea', 'Facial redness, flushing and spots, which can occasionally affect children as well as adults.'],
    ],
  },
  {
    id: 'sexual',
    title: 'Sexual health',
    pageTitle: 'Sexual health conditions',
    blurb: 'Discreet, private assessment of genital skin conditions by a consultant.',
    intro: 'Discreet, private assessment of genital skin conditions by a consultant dermatologist, in a confidential setting. If you are unsure whether we can help, call us and we will advise.',
    image: '/images/ai/private-door.webp',
    alt: 'A private consultation room door with warm light behind frosted glass',
    links: [['Balanitis', 'balanitis'], ['Genital Warts', 'genital-warts']],
  },
].map((g) => ({
  ...g,
  pageTitle: g.pageTitle || g.title,
  href: `${CONDITIONS_PAGE}#${g.id}`,
  links: g.links.map(([label, slug, desc]) => ({ label, href: BUILT_PAGES.has(slug) ? `/${slug}/` : u(slug), desc: desc || CONDITION_DESC[slug] })),
}));


// One-line summaries for the Treatments page, condensed from each treatment's
// page on the live site.
const TREATMENT_DESC = {
  'acne-treatment': 'Assessment and treatment of all forms of acne, including adult acne, matched to its type and severity.',
  'isotretinoin-acne-treatment-roaccutane': 'Oral isotretinoin for severe or persistent acne, prescribed and monitored by a dermatologist with regular blood tests.',
  'photodynamic-therapy': 'Targeted light therapy for some non-melanoma skin cancers and sun damage, as conventional PDT or daylight PDT in summer.',
  phototherapy: 'Narrowband UVB light therapy for psoriasis, eczema and vitiligo when creams alone are not giving enough control.',
  cryotherapy: 'Freezing with liquid nitrogen to remove skin tags, warts, actinic keratoses and some superficial skin cancers.',
  'iontopheresis-treatment': 'An in-clinic treatment for excessive sweating of the hands or feet, without injections.',
  'skin-surgery': 'Outpatient skin surgery, including excisions, shave excisions, curettage and cautery, punch biopsies and nail surgery.',
  'wart-treatment': 'Cryotherapy for persistent or spreading warts and verrucas that have not cleared with over-the-counter treatments.',
  'prp-for-hair-loss': 'Platelet-rich plasma from your own blood, injected into the scalp, for pattern hair loss or alopecia areata in men and women.',
  'prp-with-exosomes-hybrid-hair-loss-treatment': 'A hybrid treatment combining PRP with exosomes from your own cells, aimed at increasing hair density.',
  'tricopat-hair-loss-treatment': 'A needle-free treatment for pattern hair loss and telogen effluvium, combining acoustic waves, LED light and growth factors.',
  'dutasteride-mesotherapy-scalp-injections': 'Dutasteride and biotin injected into the scalp to slow the progression of hereditary hair thinning.',
  'steroid-injections': 'Injections that reduce inflammation around the hair follicles in patches of alopecia areata on the scalp, brows or beard.',
  trichology: 'Detailed assessment of hair loss and scalp conditions to find the cause and agree the right next steps.',
  'male-pattern-balding': 'Assessment of male pattern hair loss, with scalp examination and photographs to track changes over time.',
  'dcp-treatment-for-alopecia-areata': 'Diphencyprone (DCP) immunotherapy for patchy alopecia areata, started after assessment by a hair specialist.',
  'jak-inhibitor-biologics-for-alopecia-areata': 'JAK inhibitor medicines for alopecia areata, considered when conventional treatment has not worked well enough.',
  'mole-mapping': 'A painless skin check with a dermatoscope to find and record moles that need monitoring.',
  'skin-biopsy': 'A small sample of skin, analysed by a dermatology pathologist to confirm a diagnosis.',
  'scalp-biopsy': 'Small samples of scalp and hair follicles, used to find the cause of hair loss when examination alone cannot.',
  'patch-testing': 'Tests to find the substances behind allergic contact dermatitis, for ongoing rashes or eczema.',
  'allergy-testing': 'A single blood test (ALEX2) that checks your response to more than 300 allergens.',
  'skin-prick-allergy-test': 'Skin prick testing for allergies to common airborne and food allergens.',
};

const TREATMENTS_PAGE = '/dermatology-treatments/';

export const treatments = [
  {
    id: 'skin',
    title: 'Medical skin treatments',
    intro: 'When a skin condition needs more than a prescription, these are the treatments and procedures our dermatologists carry out in clinic, from light therapies to minor surgery.',
    pagePhoto: '/images/photos/phototherapy-laser.webp',
    pagePhotoAlt: 'A clinician using a handheld light therapy device on a patient\u2019s arm',
    pageSat: '/images/photos/cryo-sm.webp',
    pageSatAlt: 'A patient having cryotherapy at the clinic',
    summary: 'Prescription treatments, light therapies and minor surgery for acne, rosacea, psoriasis, warts and skin lesions.',
    image: '/images/photos/phototherapy-booth.webp',
    alt: 'A patient standing in the clinic’s full-body phototherapy cabinet',
    satellite: '/images/photos/cryo-smile-sm.webp',
    satelliteAlt: 'Dr Martin Wade chatting with a patient before cryotherapy',
    links: [
      ['Acne Treatment', 'acne-treatment'], ['Isotretinoin (Roaccutane)', 'isotretinoin-acne-treatment-roaccutane'],
      ['Photodynamic Therapy', 'photodynamic-therapy'], ['Phototherapy', 'phototherapy'], ['Cryotherapy', 'cryotherapy'],
      ['Iontophoresis', 'iontopheresis-treatment'], ['Skin Surgery', 'skin-surgery'], ['Wart Treatment', 'wart-treatment'],
    ],
  },
  {
    id: 'hair',
    title: 'Medical hair treatments',
    intro: 'Hair loss treatment always follows a diagnosis. After examining your scalp, a dermatologist with a special interest in hair explains which options suit your type of hair loss, and whether treatment is likely to help.',
    pagePhoto: '/images/photos/scalp-exam-wide.webp',
    pagePhotoAlt: 'A dermatologist examining a seated patient\u2019s scalp',
    pageSat: '/images/photos/scalp-parting-sm.webp',
    pageSatAlt: 'A dermatologist examining a patient\u2019s scalp through a dermatoscope',
    summary: 'Evidence-based options for alopecia and thinning hair, from injections and PRP to the latest JAK inhibitors.',
    image: '/images/photos/scalp-exam.webp',
    alt: 'A dermatologist examining a patient’s scalp with a dermatoscope',
    satellite: '/images/photos/scalp-parting-sm.webp',
    satelliteAlt: 'A dermatologist examining a patient\u2019s scalp through a dermatoscope',
    links: [
      ['PRP for Hair Loss', 'prp-for-hair-loss'], ['PRP with Exosomes', 'prp-with-exosomes-hybrid-hair-loss-treatment'],
      ['Tricopat Hair Loss Treatment', 'tricopat-hair-loss-treatment'],
      ['Dutasteride Mesotherapy', 'dutasteride-mesotherapy-scalp-injections'], ['Steroid Injections', 'steroid-injections'],
      ['Trichology', 'trichology'], ['Male Pattern Balding', 'male-pattern-balding'],
      ['DCP for Alopecia Areata', 'dcp-treatment-for-alopecia-areata'],
      ['JAK Inhibitors for Alopecia Areata', 'jak-inhibitor-biologics-for-alopecia-areata'],
    ],
  },
  {
    id: 'tests',
    title: 'Diagnostics and tests',
    intro: 'Most diagnoses are made at your consultation. When a test is needed to confirm one, we can usually arrange it here at the clinic.',
    pagePhoto: '/images/photos/mole-check.webp',
    pagePhotoAlt: 'A dermatologist checking a mole on a patient\u2019s shoulder with a dermatoscope',
    pageSat: '/images/ai/dermatoscope.webp',
    pageSatAlt: 'A handheld dermatoscope with its lens lit',
    summary: 'Mole mapping, biopsies and allergy testing on site, so you get answers without a separate referral.',
    image: '/images/photos/dermatoscope-face.webp',
    alt: 'A dermatologist examining a patient’s face through a dermatoscope',
    satellite: '/images/ai/dermatoscope.webp',
    satelliteAlt: 'A handheld dermatoscope with its lens lit',
    links: [
      ['Mole Mapping', 'mole-mapping'], ['Skin Biopsy', 'skin-biopsy'], ['Scalp Biopsy', 'scalp-biopsy'],
      ['Patch Testing', 'patch-testing'], ['Allergy Testing', 'allergy-testing'], ['Skin Prick Allergy Test', 'skin-prick-allergy-test'],
    ],
  },
].map((g) => ({
  ...g,
  href: `${TREATMENTS_PAGE}#${g.id}`,
  links: g.links.map(([label, slug]) => ({ label, href: slug.startsWith('http') ? slug : BUILT_PAGES.has(slug) ? `/${slug}/` : u(slug), desc: TREATMENT_DESC[slug] })),
}));

export const team = [
  {
    id: 'wade',
    name: 'Dr Martin Wade',
    role: 'Consultant Dermatologist and Medical Director',
    letters: 'BMed Sci, MB BS, FACD',
    image: '/images/team/wade.webp',
    href: u('dermatologist-dr-martin-wade'),
    bio: [
      'Dr Martin Wade is an experienced, Australian-trained Consultant Dermatologist based at The London Skin and Hair Clinic. He is registered with the General Medical Council and is on the Specialist Register for Dermatology.',
      'He specialises in hair loss and scalp conditions in women, men and children, and is experienced in diagnosing and treating skin cancer, having trained with major Australian melanoma units. He also consults across all general dermatology, with a special interest in acne, general skin health and cosmetic dermatology.',
    ],
    focus: ['Hair loss', 'Skin cancer', 'Acne', 'Children'],
  },
  {
    id: 'clayton',
    name: 'Dr Nicola Clayton',
    role: 'Consultant Dermatologist',
    letters: 'MB, ChB, BSc, MRCP(UK) (Dermatology)',
    image: '/images/team/clayton.webp',
    href: u('dermatologist-dr-nicola-clayton'),
    bio: [
      'Dr Nicola Clayton is a British-trained Consultant Dermatologist with a special interest in hair loss and scalp conditions. Her NHS Consultant post is at West Middlesex University Hospital and Chelsea & Westminster Hospital NHS Foundation Trust, where she treats adults and paediatric patients with a wide range of general dermatological diseases.',
      'Through personal experience of widespread hair loss secondary to alopecia areata, Dr Clayton understands first-hand what it is like to have an appearance-altering condition. She sees and treats women, men and children with scalp conditions and hair loss, and takes time to understand each patient’s concerns.',
    ],
    focus: ['Alopecia', 'Scalp conditions', 'Adults and children'],
  },
  {
    id: 'crawley',
    name: 'Dr Jennifer Crawley',
    role: 'Consultant Dermatologist',
    letters: 'MBChB, BSc, MRCP UK (Derm)',
    image: '/images/team/crawley.webp',
    href: u('dermatologist-dr-jennifer-crawley'),
    bio: [
      'Dr Jennifer Crawley is a Consultant Dermatologist. Her NHS post is at University College Hospital London (UCLH). She consults on all general adult dermatology in addition to paediatric dermatology, and undertook specialist training at St John’s Institute of Dermatology.',
      'Specialist interests include psoriasis, eczema, acne, rosacea, skin cancer, lumps and bumps and mole checks. She also performs minor surgical excisions, skin biopsies, cryotherapy, steroid injections, removal of cysts and curettage and cautery.',
    ],
    focus: ['Psoriasis', 'Eczema', 'Mole checks', 'Minor surgery'],
  },
  {
    id: 'mashayekhi',
    name: 'Dr Soudeh Mashayekhi',
    role: 'Consultant Dermatologist',
    letters: 'MBBS (Distinction), BSc, MRCP (Derm), PGCert (Research)',
    image: '/images/team/mashayekhi.webp',
    href: u('dr-soudeh-mashayekhi'),
    bio: [
      'Dr Soudeh Mashayekhi is a UK trained Consultant Dermatologist who sees and treats adults and children for all skin conditions. She works as a Consultant in the NHS at the West Hertfordshire Hospitals NHS Trust.',
      'She excels in diagnosing and managing acne, eczema, psoriasis, vitiligo, nail disease, hair loss and urticaria, with a specialist interest in medical dermatology for severe skin disease that has not responded to first line treatments. She also has extensive experience in skin checks for skin cancer.',
    ],
    focus: ['Medical dermatology', 'Vitiligo', 'Skin checks', 'Keloids'],
  },
];

export const posts = [
  {
    title: 'What Causes Eczema Flare-Ups, and How Can You Reduce Them?',
    date: '2026-10-27',
    excerpt: 'Eczema has a frustrating habit of settling down for a while and then flaring up again, often just when you thought your skin had finally calmed.',
    image: '/images/ai/blog-eczema.webp',
    alt: 'Hands smoothing emollient cream onto a forearm with dry eczema patches',
    href: `${OLD}/what-causes-eczema-flare-ups-and-how-can-you-reduce-them/`,
    tag: 'Eczema',
  },
  {
    title: 'Managing Adult Breakouts: How to Control and Prevent Hormonal Acne',
    date: '2026-10-08',
    excerpt: 'Acne is usually thought of as a teenage problem, but for plenty of adults it never really goes away, or it returns years after adolescence.',
    image: '/images/ai/blog-hormonal-acne.webp',
    alt: 'A woman checking breakouts along her jawline in a bathroom mirror',
    href: `${OLD}/managing-adult-breakouts-how-to-control-and-prevent-hormonal-acne/`,
    tag: 'Acne',
  },
  {
    title: 'Mole Mapping Explained: When (and Why) to Get Your Moles Checked',
    date: '2026-09-30',
    excerpt: 'Skin cancer is one of the most treatable cancers when it is found early, and early detection almost always comes down to noticing that a mole has changed.',
    image: '/images/ai/blog-mole-mapping.webp',
    alt: 'A dermatologist examining a mole on a patient’s back with a dermatoscope',
    href: `${OLD}/mole-mapping-explained-when-and-why-to-get-your-moles-checked/`,
    tag: 'Moles',
  },
  {
    title: 'How Long Does It Take for Acne Scars to Fade?',
    date: '2026-09-18',
    excerpt: 'Once a breakout has settled, the marks it leaves behind can be just as frustrating as the spots were.',
    image: '/images/ai/blog-acne-scars.webp',
    alt: 'Close-up of a cheek with faded post-acne marks',
    href: `${OLD}/how-long-does-it-take-for-acne-scars-to-fade/`,
    tag: 'Acne',
  },
  {
    title: 'What Does Skin Cancer Look Like? A Dermatologist’s Guide to Spotting the Signs',
    date: '2026-09-09',
    excerpt: 'Most of us notice something on our skin from time to time and wonder whether it matters.',
    image: '/images/ai/blog-skin-cancer.webp',
    alt: 'A man checking a mole on his shoulder with a hand mirror',
    href: `${OLD}/what-does-skin-cancer-look-like-a-dermatologists-guide-to-spotting-the-signs/`,
    tag: 'Skin cancer',
  },
  {
    title: 'Finasteride and Dutasteride: Updated Information for Patients',
    date: '2026-08-27',
    excerpt: 'The MHRA has reviewed the evidence for finasteride and dutasteride and recommended further measures for patients.',
    image: '/images/ai/blog-finasteride.webp',
    alt: 'A pharmacy bottle, tablets and a patient leaflet on navy linen',
    href: `${OLD}/finasteride-and-dutasteride-updated-information-for-patients/`,
    tag: 'Hair loss',
  },
];

export const faqs = [
  {
    q: 'Do I need a referral to book an appointment?',
    a: 'No. You can book directly with us. If you are using private health insurance, check with your insurer, as many require a GP referral before they cover the fees. If your GP has written a referral, bring it along, as it may hold useful information for your dermatologist.',
  },
  {
    q: 'How quickly can I be seen?',
    a: 'We offer appointments Monday to Saturday, including lunchtimes and evenings. If you are self-paying and happy to see any of our dermatologists, we can often book you in within a few days. Seeing a specific dermatologist or using insurance can take up to a few weeks.',
  },
  {
    q: 'How much does a consultation cost?',
    a: 'A new skin condition consultation is £300, a new hair or scalp consultation is £395, and a follow-up is £255. Tests, procedures and specialised conditions are charged separately. Prescribed medication is on a private prescription. Our fee guide has the full list.',
    link: { label: 'View the fee guide', href: '/fee-guide/' },
  },
  {
    q: 'Can you bill my private health insurer directly?',
    a: 'Yes. With a valid membership number and authorisation code from one of our approved insurers, we bill them directly for consultations and treatment. Without an authorisation code, you pay on the day and we give you an invoice to claim back. Laser, cosmetic treatments and products cannot be billed to insurers.',
    link: { label: 'Read the insured patient guide', href: '/insured-patient-guide/' },
  },
  {
    q: 'What happens during a dermatology consultation?',
    a: 'Your dermatologist reviews your medical history, asks about your symptoms and examines you. They may suggest tests such as swabs, blood tests or a skin biopsy. Many patients leave with a diagnosis and treatment plan, and most are invited back for a follow-up to check how treatment is working.',
  },
  {
    q: 'Can I have a procedure on the same day as my consultation?',
    a: 'Procedures are usually booked on a separate day. This gives you time to consider the information first, and many insurers need a medical report before they approve a procedure. However, if you are travelling from far, let us know when you book your appointment and we will do our best to accommodate you.',
  },
  {
    q: 'Do you offer video consultations?',
    a: 'Yes. Many of our dermatologists offer remote video consultations as well as face to face appointments at our clinic beside Holborn station. For hair loss or scalp conditions we will need to see you in clinic so the dermatologist can examine your scalp and take photographs. For skin cancer or moles we do require you to be seen in person at the clinic for assessment.',
  },
];

export const navMain = [
  { label: 'About', href: '/our-vision-mission-and-values/', mega: 'about' },
  { label: 'Conditions', href: CONDITIONS_PAGE, mega: 'conditions' },
  { label: 'Treatments', href: TREATMENTS_PAGE, mega: 'treatments' },
  { label: 'Dermatologists', href: '/find-a-dermatologist/' },
  { label: 'Fees', href: '/fee-guide/' },
  { label: 'For patients', href: '/patient-registration/', mega: 'patients' },
  { label: 'Blog', href: '/news/' },
  { label: 'Contact', href: '/contact-our-clinic/', mega: 'contact' },
];

export const patientLinks = [
  ['Patient Registration', '/patient-registration/'], ['Fee Guide', '/fee-guide/'], ['Insured Patient Guide', '/insured-patient-guide/'],
  ['Repeat Prescription Request', '/repeat-prescription-request/'], ['FAQs', '/frequently-asked-questions/'], ['Payment', '/payment/'],
  ['Dermatologie Privée', '/dermatologie-privee/'],
  ['For GPs and Referrers', '/for-gps-and-specialists/'], ['Blog', '/news/'], ['Recruitment', '/recruitment/'],
  ['Feedback and Complaints', '/feedback/'], ['Media', '/media/'],
].map(([label, href]) => ({ label, href }));

export const legalLinks = [
  ['Privacy Policy', '/privacy-policy/'], ['Terms and Conditions', '/terms-and-conditions/'], ['CMA 2014 Order', '/cma-2014-order/'],
].map(([label, href]) => ({ label, href }));

// "For patients" dropdown, grouped as on the live site's menu
export const patientsMenu = [
  {
    title: 'Helpful information',
    links: [
      ['Patient registration', '/patient-registration/'], ['Fee guide', '/fee-guide/'],
      ['Insured patient guide', '/insured-patient-guide/'], ['Repeat prescription request', '/repeat-prescription-request/'],
      ['FAQs', '/frequently-asked-questions/'], ['Terms and conditions', '/terms-and-conditions/'],
      ['Coronavirus', '/coronavirus/'], ['Payment', '/payment/'],
    ].map(([label, href]) => ({ label, href })),
  },
  {
    title: 'Alternative languages',
    links: [{ label: 'Dermatologie privée', href: '/dermatologie-privee/', lang: 'fr' }],
  },
];

// "Contact" dropdown, as on the live site's menu
export const contactMenu = [
  {
    title: 'Contact us',
    links: [
      ['Book a consultation', '/book-online/'], ['Find us', '/contact-our-clinic/'],
      ['Feedback and complaints', '/feedback/'], ['Media', '/media/'], ['Recruitment', '/recruitment/'],
    ].map(([label, href]) => ({ label, href })),
  },
];

// "About" dropdown, as on the live site's menu
export const aboutMenu = [
  {
    title: 'About the clinic',
    links: [
      ['Our vision, mission and values', '/our-vision-mission-and-values/'],
      ['Patient reviews', '/feedback/'], ['Privacy policy', '/privacy-policy/'], ['CMA 2014 Order', '/cma-2014-order/'],
    ].map(([label, href]) => ({ label, href })),
  },
  {
    title: 'For professionals',
    links: [
      ['For GPs and referrers', '/for-gps-and-specialists/'], ['GP education', '/gp-education/'], ['For registrars', '/for-registrars/'],
    ].map(([label, href]) => ({ label, href })),
  },
];
