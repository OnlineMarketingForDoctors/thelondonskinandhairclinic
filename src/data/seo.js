// Meta titles and descriptions from the SEO setup document ("Recommended Meta
// Titles & Descriptions", 1/6 to 6/6), keyed by page address. Base.astro looks
// each page up here by its path, so a page that has not been rebuilt yet picks
// up its wording as soon as it is added at the same address. Addresses listed
// here win over any title or description passed in by the page.
export const SEO = {
  '/': {
    title: 'Dermatology Clinic London | London Skin & Hair Clinic',
    description: 'Consultant-led private dermatology clinic in Holborn, London. GMC-registered dermatologists, CQC-rated Good. Book a skin consultation online 24/7.',
  },
  '/dermatology-conditions/': {
    title: 'Skin Conditions We Treat | Dermatologists London',
    description: 'From acne and eczema to skin cancer and moles, our consultant dermatologists diagnose and treat skin conditions in Holborn, London. Book online.',
  },
  '/dermatology-treatments/': {
    title: 'Dermatology Treatments London | London Skin & Hair',
    description: 'Medical dermatology treatments in London: Roaccutane, photodynamic therapy, phototherapy, skin surgery and more, led by consultant dermatologists.',
  },
  '/skin-cancer/': {
    title: 'Skin Cancer Check London | Consultant Dermatologists',
    description: 'Worried about a mark or mole? Get a skin cancer check with a consultant dermatologist in Holborn, London, with on-site biopsy and surgery. Book online.',
  },
  '/moles/': {
    title: 'Mole Check & Mole Removal London | London Skin & Hair',
    description: 'Mole checks and mole removal with consultant dermatologists in Central London. Suspicious moles assessed and removed on site. Insured & self-pay welcome.',
  },
  '/mole-mapping/': {
    title: 'Mole Assessment London | By a Consultant Dermatologist',
    description: 'Worried about a mole? Book a mole assessment by a consultant dermatologist in Holborn, London, with clear advice on next steps. Book online.',
  },
  '/dermatology-conditions-acne/': {
    title: 'Acne Dermatologist London | Adult & Hormonal Acne',
    description: 'See a consultant dermatologist for acne in London. Treatment plans for adult, hormonal and severe acne, including Roaccutane. Book a consultation.',
  },
  '/eczema-and-dermatitis/': {
    title: 'Eczema & Dermatitis Treatment London | Dermatologists',
    description: 'Expert eczema and dermatitis care in London: diagnosis, patch testing, phototherapy and biologics from consultant dermatologists. Book online 24/7.',
  },
  '/psoriasis/': {
    title: 'Psoriasis Treatment London | Consultant Dermatologists',
    description: 'Get psoriasis under control with consultant dermatologists in London: creams, phototherapy and biologic treatments. Insured & self-pay welcome.',
  },
  '/rosacea/': {
    title: 'Rosacea Treatment London | Consultant Dermatologists',
    description: 'Calm redness, flushing and spots with rosacea treatment from consultant dermatologists in London, with a personalised plan for lasting control. Book online.',
  },
  '/contact-dermatitis/': {
    title: 'Contact Dermatitis London | Patch Testing & Treatment',
    description: 'Find the cause of your contact dermatitis with patch testing and expert treatment from consultant dermatologists in Holborn, London. Book online.',
  },
  '/cysts/': {
    title: 'Cyst Removal London | Sebaceous & Epidermoid Cysts',
    description: 'Safe removal of sebaceous and epidermoid cysts by consultant dermatologists in Central London, with minor surgery on site. Book a consultation.',
  },
  '/warts-verrucas/': {
    title: 'Wart & Verruca Removal London | Dermatologist-Led',
    description: 'Stubborn warts or verrucas? Consultant dermatologists in London offer cryotherapy and other proven wart treatments. Book online 24/7.',
  },
  '/vitiligo/': {
    title: 'Vitiligo Treatment London | Consultant Dermatologists',
    description: 'Vitiligo diagnosis and treatment in London, including phototherapy, from consultant dermatologists in Holborn. Book a skin consultation online.',
  },
  '/melasma/': {
    title: 'Melasma Treatment London | Pigmentation Dermatologists',
    description: 'Consultant dermatologist treatment for melasma and pigmentation in Central London. Personalised plans for lasting results. Book online 24/7.',
  },
  '/urticaria/': {
    title: 'Urticaria & Hives Treatment London | Dermatologists',
    description: 'Recurring hives or urticaria? Our London dermatologists find the trigger with allergy testing and plan treatment that works. Book a consultation.',
  },
  '/fungal-skin-infection/': {
    title: 'Fungal Skin Infection Treatment London | Dermatologists',
    description: 'Diagnosis and treatment of fungal skin and nail infections by consultant dermatologists in Holborn, London. Insured & self-pay welcome.',
  },
  '/impetigo/': {
    title: 'Impetigo: Symptoms, Causes & Treatment | Dermatologists',
    description: 'What impetigo looks like, how it spreads and how it is treated in adults and children. Advice from consultant dermatologists in London.',
  },
  '/keloids/': {
    title: 'Keloid Scar Treatment London | London Skin & Hair',
    description: 'Keloid scar treatment in London from consultant dermatologists, with a plan to flatten and soften raised scars. Book a consultation online.',
  },
  '/milia/': {
    title: 'Milia Removal London | Causes & Treatment',
    description: 'Safe milia removal by consultant dermatologists in Central London. Find out what causes milia and how to stop them coming back. Book online.',
  },
  '/onycholysis/': {
    title: 'Onycholysis: Causes, Pictures & Treatment | Dermatologists',
    description: 'Why is your nail lifting from the nail bed? What causes onycholysis, how it is treated and when to see a consultant dermatologist in London.',
  },
  '/cradle-cap/': {
    title: 'Cradle Cap: Causes & Treatment | Paediatric Dermatology',
    description: 'What causes cradle cap, how to treat it at home and when to see a paediatric dermatologist. Expert advice from our London skin clinic.',
  },
  '/epidermolysis-bullosa/': {
    title: 'Epidermolysis Bullosa | Paediatric Dermatologists London',
    description: 'Specialist care for children with epidermolysis bullosa from paediatric dermatologists in London. Book a consultation with our team.',
  },
  '/haemangiomas/': {
    title: 'Haemangioma Treatment London | Paediatric Dermatology',
    description: 'Assessment and treatment of infantile haemangiomas by paediatric dermatologists in London, with advice on when a birthmark needs care. Book online.',
  },
  '/molluscum/': {
    title: 'Molluscum Contagiosum Treatment | Children & Adults',
    description: 'Molluscum contagiosum treatment for children and adults from consultant dermatologists in London. Find out how it spreads and how to clear it.',
  },
  '/balanitis/': {
    title: 'Balanitis Treatment London | Discreet Dermatology Care',
    description: 'Discreet diagnosis and treatment of balanitis by consultant dermatologists in Holborn, London. Insured & self-pay welcome. Book online 24/7.',
  },
  '/genital-warts/': {
    title: 'Genital Warts Treatment London | Discreet & Private',
    description: 'Private, discreet genital wart treatment by consultant dermatologists in Central London, including cryotherapy. Book a confidential consultation.',
  },
  '/acne-treatment/': {
    title: 'Acne Treatment London | Consultant Dermatologists',
    description: 'Clear skin with acne treatment from consultant dermatologists in London: prescription creams, Roaccutane and acne scar treatment. Book online.',
  },
  '/isotretinoin-acne-treatment-roaccutane/': {
    title: 'Roaccutane (Isotretinoin) London | Private Dermatologist',
    description: 'Private Roaccutane (isotretinoin) treatment in London, prescribed and monitored by consultant dermatologists. Book your acne consultation online.',
  },
  '/photodynamic-therapy/': {
    title: 'Photodynamic Therapy (PDT) London | Dermatologist-Led',
    description: 'Photodynamic therapy (PDT) in London for actinic keratosis and superficial skin cancers, from consultant dermatologists. Book a consultation.',
  },
  '/phototherapy/': {
    title: 'Phototherapy London | UVB Light Therapy for Psoriasis',
    description: 'Narrowband UVB phototherapy in London for psoriasis, eczema and vitiligo, supervised by consultant dermatologists. Book a consultation online.',
  },
  '/skin-surgery/': {
    title: 'Skin Surgery London | Mole, Cyst & Lesion Removal',
    description: 'Minor skin surgery in Holborn, London: removal of moles, cysts and skin lesions by consultant dermatologists. Skin surgery from £1,100.',
  },
  '/cryotherapy/': {
    title: 'Cryotherapy for Skin Lesions London | Dermatologists',
    description: 'Cryotherapy in London for warts, verrucas, actinic keratosis and other skin lesions, delivered by consultant dermatologists. Book online 24/7.',
  },
  '/wart-treatment/': {
    title: 'Wart Treatment London | Cryotherapy & Removal',
    description: 'Get rid of stubborn warts and verrucas with dermatologist-led wart treatment in London, including cryotherapy. Book your appointment online.',
  },
  '/allergy-testing/': {
    title: 'Allergy Testing London | Skin Allergy Dermatologists',
    description: 'Skin allergy testing in London, including patch and skin prick tests, with results explained by a consultant dermatologist. Book online 24/7.',
  },
  '/skin-prick-allergy-test/': {
    title: 'Skin Prick Allergy Test London | Dermatologist-Led',
    description: 'Skin prick allergy testing in Central London, with your results explained by a consultant dermatologist. Insured & self-pay welcome. Book online.',
  },
  '/patch-testing/': {
    title: 'Patch Testing London | Contact Allergy Testing',
    description: 'Find the cause of contact dermatitis with patch testing in Holborn, London. Patch testing from £500 with consultant dermatologists. Book online.',
  },
  '/skin-biopsy/': {
    title: 'Skin Biopsy London | Consultant Dermatologists',
    description: 'Skin biopsy in London to diagnose rashes, lesions and suspected skin cancer, performed by consultant dermatologists. Book a consultation.',
  },
  '/find-a-dermatologist/': {
    title: 'Dermatologist London | Find a Consultant Dermatologist',
    description: 'Find a consultant dermatologist in London. Choose from our GMC-registered specialists by condition and book a skin consultation online 24/7.',
  },
};

// '/moles', '/moles/' and '/moles/index.html' all find the same entry
export const seoFor = (pathname) => SEO[`${pathname.replace(/(index)?\.html$/, '').replace(/\/+$/, '')}/`];
