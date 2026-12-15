// The "For patients" pages: one entry per page, in menu order. Used by the
// shared PatientPage layout for the sub-navigation and by the footer.
export const patientPages = [
  { slug: 'patient-registration', label: 'Patient registration', short: 'Registration' },
  { slug: 'fee-guide', label: 'Fee guide', short: 'Fees' },
  { slug: 'insured-patient-guide', label: 'Insured patient guide', short: 'Insurance' },
  { slug: 'repeat-prescription-request', label: 'Repeat prescription request', short: 'Repeat prescriptions' },
  { slug: 'frequently-asked-questions', label: 'FAQs', short: 'FAQs' },
  { slug: 'terms-and-conditions', label: 'Terms and conditions', short: 'Terms' },
  { slug: 'coronavirus', label: 'Coronavirus', short: 'Coronavirus' },
  { slug: 'payment', label: 'Payment', short: 'Payment' },
  { slug: 'dermatologie-privee', label: 'Dermatologie privée', short: 'Dermatologie privée', lang: 'fr' },
].map((p) => ({ ...p, href: `/${p.slug}/` }));

export const insurers = [
  'Aetna International',
  'Allianz Worldwide Care',
  'Aviva',
  'AXAPPP',
  'AXAPPP International',
  'BUPA UK',
  'BUPA Global',
  'Cigna International / Cigna Envoy',
  'Exeter Family Friendly',
  'GeoBlue (Blue Cross Blue Shield Global Solutions)*',
  'Healix',
  'Henner (GMC)',
  'International Medical Group (IMG)',
  'UnitedHealthcare International',
  'Vitality',
  'WPA',
];

// Fee guide, from the live site's fee guide. Prices as published there.
export const feeGroups = [
  {
    id: 'appointments',
    title: 'Dermatologist appointments',
    rows: [
      ['New patient consultation, skin condition', '£300'],
      ['New patient consultation, hair or scalp condition', '£395'],
      ['Follow-up consultation', '£255'],
      ['Complex dermatology or psychodermatology appointment (60 minutes)', '£585'],
    ],
  },
  {
    id: 'tests',
    title: 'Tests',
    rows: [
      ['Blood tests', 'From £70'],
      ['Fungal or bacterial swab (per swab)', '£81'],
      ['Skin scraping (per sample)', '£104'],
      ['Viral swab (per swab)', 'From £90'],
      ['Pregnancy test (urine)', '£10'],
      ['Histopathology', 'From £250'],
      ['Histopathology (alopecia protocol)', 'From £480'],
      ['Allergy patch testing', 'From £500'],
    ],
  },
  {
    id: 'procedures',
    title: 'Procedures',
    rows: [
      ['Intralesional triamcinolone (steroid) injections', 'From £225 to £295'],
      ['Cryotherapy (freezing), up to 3 lesions', 'From £240'],
      ['Cryotherapy (freezing), 4 or more lesions', 'From £365'],
      ['Skin biopsy', 'From £950'],
      ['Scalp biopsy (with IMF)', 'From £1,440'],
      ['Skin surgery, excision of lesion, cautery and curettage', 'From £1,100'],
      ['Skin surgery of malignant lesion or BCC (primary or secondary)', 'From £1,700'],
      ['Complex surgery', 'From £1,950'],
      ['Photodynamic therapy (PDT), up to 3 lesions (per session)', 'From £850'],
      ['Photodynamic therapy (PDT), 4 or more lesions or field treatment', 'From £1,150'],
      ['Botulinum injections for hyperhidrosis (armpits, palms or feet)', '£550 per 100 units'],
      ['Phototherapy (narrowband UVB) treatment session', 'From £85'],
    ],
  },
  {
    id: 'hair',
    title: 'Trichology, hair and scalp treatments',
    rows: [
      ['Steroid injections for alopecia areata (dermatologist)', '£295'],
      ['Steroid injections for alopecia areata (HCA)', '£225'],
      ['PRP (platelet-rich plasma) treatment, one session', '£475'],
      ['PRP (platelet-rich plasma) treatment, three sessions', '£1,275'],
      ['Dutasteride mesotherapy scalp injections, one session', '£475'],
      ['Dutasteride mesotherapy scalp injections, three sessions', '£1,275'],
      ['Digital scalp medical photography (set of photographs)', '£45'],
      ['Tricopat course of 4 treatments (including tip)', '£1,500'],
      ['Tricopat single session (tip not included)', '£375'],
      ['Tricopat replacement tip', '£130'],
    ],
  },
  {
    id: 'other',
    title: 'Other services',
    rows: [
      ['Digital scalp medical photography (set of photographs)', '£45'],
      ['Repeat prescription (2 business days and posted)', '£15'],
      ['Repeat prescription (collect same day or sent to a pharmacy)', '£30'],
    ],
  },
];
