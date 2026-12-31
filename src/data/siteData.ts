import { getWpData } from './wpBridge';

export type RevealMode = 'slider' | 'fade';

export interface ProofCase {
  id: string;
  title: string;
  beforeImage?: string;
  afterImage: string;
  revealMode: RevealMode;
  beforeLabel?: string;
  afterLabel?: string;
  aspectRatio?: number;
}

export interface ServiceItem {
  id: string;
  number: string;
  group?: 'hair' | 'face' | 'body' | 'allied';
  title: string;
  summary: string;
  details: string;
  image: string;
  previewImage?: string;
  wideImage?: string;
  aspectRatio?: number;
  proofGallery?: ProofCase[];
  focusAreas: string[];
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

export interface BlogArticle {
  id: string;
  slug?: string;
  permalink?: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  excerpt: string;
  image: string;
  beforeImage?: string;
  revealMode?: RevealMode;
  beforeLabel?: string;
  afterLabel?: string;
  aspectRatio?: number;
  takeaways: string[];
  body: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Clinic Space' | 'Hair Results' | 'Skin & Body';
  image: string;
  beforeImage?: string;
  revealMode?: RevealMode;
  beforeLabel?: string;
  afterLabel?: string;
  aspectRatio?: number;
  caption: string;
}

export const PROOF_CASES: Record<string, ProofCase> = {
  hair01: {
    id: 'hair-01',
    title: 'High-Density Frontal & Crown FUE (4,500 Grafts)',
    beforeImage: '/images/proof/1x1/hair/01-hair-restoration-4500-h2055-before.jpg',
    afterImage: '/images/proof/1x1/hair/01-hair-restoration-4500-h2055-after.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before',
    afterLabel: 'After · 4,500 Grafts',
    aspectRatio: 1,
  },
  hair02: {
    id: 'hair-02',
    title: 'Temporal & Hairline Reconstruction (4,000 Grafts)',
    beforeImage: '/images/proof/1x1/hair/02-hair-restoration-4000-h2057-before.jpg',
    afterImage: '/images/proof/1x1/hair/02-hair-restoration-4000-h2057-after.jpg',
    revealMode: 'slider',
    beforeLabel: 'Before',
    afterLabel: 'After · 4,000 Grafts',
    aspectRatio: 1,
  },
  hair03: {
    id: 'hair-03',
    title: 'Vertex & Hairline Revival (3,500 Grafts)',
    beforeImage: '/images/proof/1x1/hair/03-hair-restoration-3500-h2059-before.jpg',
    afterImage: '/images/proof/1x1/hair/03-hair-restoration-3500-h2059-after.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before',
    afterLabel: 'After · 3,500 Grafts',
    aspectRatio: 1,
  },
  hair04: {
    id: 'hair-04',
    title: 'Crown & Mid-Scalp Density (3,500 Grafts)',
    beforeImage: '/images/proof/1x1/hair/04-hair-restoration-3500-h2061-before.jpg',
    afterImage: '/images/proof/1x1/hair/04-hair-restoration-3500-h2061-after.jpg',
    revealMode: 'slider',
    beforeLabel: 'Before · Thinning',
    afterLabel: 'After · 3,500 Grafts',
    aspectRatio: 1,
  },
  hair05: {
    id: 'hair-05',
    title: 'Full Scalp & Crown Density (5,500 Grafts)',
    beforeImage: '/images/proof/1x1/hair/05-hair-restoration-5500-arbaz-before.jpg',
    afterImage: '/images/proof/1x1/hair/05-hair-restoration-5500-arbaz-after.jpg',
    revealMode: 'slider',
    beforeLabel: 'Before',
    afterLabel: 'After · 5,500 Grafts',
    aspectRatio: 1,
  },
  hair06: {
    id: 'hair-06',
    title: 'Architectural Hairline & Style Volume (4,000 Grafts)',
    beforeImage: '/images/proof/1x1/hair/06-hair-restoration-4000-maddy-before.jpg',
    afterImage: '/images/proof/1x1/hair/06-hair-restoration-4000-maddy-after.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before',
    afterLabel: 'After · 4,000 Grafts',
    aspectRatio: 1,
  },
  skin01: {
    id: 'skin-01',
    title: 'Active Acne & Post-Inflammatory Clearance',
    beforeImage: '/images/proof/1x1/skin/01-acne-blemish-clearance-before.jpg',
    afterImage: '/images/proof/1x1/skin/01-acne-blemish-clearance-after.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before · Breakouts',
    afterLabel: 'After · Clear Skin',
    aspectRatio: 1,
  },
  skin02: {
    id: 'skin-02',
    title: 'Microblading & Precision Brow Architecture',
    beforeImage: '/images/proof/4x3/02-semi-permanent-brow-artistry-before.jpg',
    afterImage: '/images/proof/4x3/02-semi-permanent-brow-artistry-after.jpg',
    revealMode: 'slider',
    beforeLabel: 'Before · Sparse',
    afterLabel: 'After · Microbladed',
    aspectRatio: 4 / 3,
  },
  skin03: {
    id: 'skin-03',
    title: "Cupid's Bow Lift & Lip Hydration",
    beforeImage: '/images/proof/4x3/03-lip-contour-rejuvenation-before.jpg',
    afterImage: '/images/proof/4x3/03-lip-contour-rejuvenation-after.jpg',
    revealMode: 'slider',
    beforeLabel: 'Before',
    afterLabel: 'After · Hydrated',
    aspectRatio: 4 / 3,
  },
  skin04: {
    id: 'skin-04',
    title: 'Under-Eye & Facial Tone Renewal',
    beforeImage: '/images/proof/1x1/skin/04-facial-rejuvenation-vitality-before.jpg',
    afterImage: '/images/proof/1x1/skin/04-facial-rejuvenation-vitality-after.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before · Dull Tone',
    afterLabel: 'After · Radiant',
    aspectRatio: 1,
  },
  skin05: {
    id: 'skin-05',
    title: 'Dermal Pigment & Laser Spot Clearance',
    beforeImage: '/images/proof/4x3/05-pigmentation-laser-clearance-before.jpg',
    afterImage: '/images/proof/4x3/05-pigmentation-laser-clearance-after.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before · Pigment',
    afterLabel: 'After · Cleared',
    aspectRatio: 4 / 3,
  },
  skin07: {
    id: 'skin-07',
    title: 'Q-Switch Laser Facial Toning',
    afterImage: '/images/proof/4x3/07-qswitch-laser-resurfacing-after.jpg',
    revealMode: 'fade',
    afterLabel: 'Q-Switch Protocol',
    aspectRatio: 4 / 3,
  },
  skin08: {
    id: 'skin-08',
    title: 'Guided Inch Loss (80 kg to 63 kg)',
    beforeImage: '/images/proof/4x3/08-body-contouring-80kg-to-63kg-before.jpg',
    afterImage: '/images/proof/4x3/08-body-contouring-80kg-to-63kg-after.jpg',
    revealMode: 'slider',
    beforeLabel: 'Before · 80 kg',
    afterLabel: 'After · 63 kg',
    aspectRatio: 4 / 3,
  },
  skin09: {
    id: 'skin-09',
    title: 'Post-Program Silhouette & Radiance Renewal',
    beforeImage: '/images/proof/4x3/09-bridal-wellness-contour-before.jpg',
    afterImage: '/images/proof/4x3/09-bridal-wellness-contour-after.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before',
    afterLabel: 'After · Renewal',
    aspectRatio: 4 / 3,
  },
};

export const CLINIC_INFO = (() => {
  const wp = getWpData()?.clinic;
  return {
    name: wp?.name || 'Seira Wellness',
    tagline: wp?.tagline || 'Advanced Care for Skin, Hair & Beauty',
    phone: wp?.phone || '+91 84520 70757',
    phoneHref: wp?.phoneHref || 'tel:+918452070757',
    whatsappNumber: wp?.whatsappNumber || '918452070757',
    email: wp?.email || 'enquiry@seirawellness.com',
    hours: wp?.hours || 'Mon – Sat · 10AM to 8PM',
    address: wp?.address || 'A1 97, 4th St, Sidco Nagar, Villivakkam, Chennai, Tamil Nadu 600049',
    copyright: wp?.copyright || '© 2026 Seira Wellness — All Rights Reserved.',
    heroBannerImage: wp?.heroBannerImage || '/images/hero-clinic.png',
  };
})();

export const CLINIC_STATS = (() => {
  const wp = getWpData()?.stats;
  return wp && wp.length > 0
    ? wp
    : [
        { value: '20+', label: 'Years of Experience' },
        { value: '5K+', label: 'Patients Treated' },
        { value: '15+', label: 'Advanced Treatments' },
        { value: '96%', label: 'Patient Satisfaction' },
      ];
})();

export const CO_FOUNDERS: Array<{
  name: string;
  role: string;
  credentials: string;
  focus: string;
  image?: string;
}> = (() => {
  const wp = getWpData()?.coFounders;
  return wp && wp.length > 0
    ? wp
    : [
        {
          name: 'Mr. Kowser',
          role: 'Co-Founder & Aesthetic Practice Lead',
          credentials: '20+ Years Experience (KBC Clinic Mumbai, Est. 2005 → Seira Wellness Chennai)',
          focus:
            'Treats hair fall & FUE hair restoration planning, facial aesthetics, and personalised skin care protocols—bringing two decades of hands-on clinical experience from Mumbai to Villivakkam, Chennai.',
        },
        {
          name: 'Ms. Nivedha Priyadharshini',
          role: 'Co-Founder · Holistic & Allied Care Practitioner',
          credentials: 'MD (Acu), PG Diploma in Counselling & Psychotherapy · 8+ Years Experience',
          focus:
            'Treats chronic pain, stress, sleep, and hormonal balance through classical 14-meridian acupuncture, and provides confidential 1-on-1 counselling and psychotherapy.',
          image: '/images/holistic/doctor_nivedha_portrait.jpg',
        },
      ];
})();

export const HOLISTIC_SPECIALIST = {
  name: 'Ms. Nivedha Priyadharshini',
  role: 'Co-Founder · Lead Acupuncture & Clinical Counselling Specialist',
  credentials: 'MD (Acu), PG Diploma in Counselling & Psychotherapy',
  experience: '8+ years of clinical practice',
  focus:
    'Classical 14-meridian acupuncture, radial pulse & tongue diagnostics, and confidential 1-on-1 psychotherapy for pain, stress, sleep, and hormonal balance.',
};

const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'hair-treatments',
    number: '01',
    title: 'Hair Treatments',
    summary:
      'Personalized solutions for hair fall, thinning, hair loss, scalp concerns, and hair restoration, based on your individual requirements.',
    details:
      'Root-cause scalp diagnostics paired with targeted hair restoration therapies and FUE transplantation designed to strengthen follicles and support natural density.',
    image: '/images/proof/1x1/hair/01-hair-restoration-4500-h2055-after.jpg',
    aspectRatio: 1,
    proofGallery: [
      PROOF_CASES.hair01,
      PROOF_CASES.hair02,
      PROOF_CASES.hair03,
      PROOF_CASES.hair04,
      PROOF_CASES.hair05,
      PROOF_CASES.hair06,
    ],
    focusAreas: ['FUE Hair Restoration', 'Scalp Density Support', 'Hairline Architecture'],
  },
  {
    id: 'cosmetic-surgery',
    number: '02',
    title: 'Cosmetic Surgery',
    summary:
      'A range of cosmetic procedures designed to enhance selected facial and body features while taking your individual goals and expectations into consideration.',
    details:
      'Guided by ethical consultation, safety standards, and proportional aesthetics to deliver balanced, refined outcomes.',
    image: '/images/proof/1x1/skin/09-bridal-wellness-contour-after.jpg',
    previewImage: '/images/proof/1x1/skin/09-bridal-wellness-contour-after.jpg',
    aspectRatio: 1,
    proofGallery: [PROOF_CASES.skin09],
    focusAreas: ['Facial Contouring', 'Body Refinement', 'Individualized Planning'],
  },
  {
    id: 'anti-aging-solutions',
    number: '03',
    title: 'Anti-Aging Solutions',
    summary:
      'Advanced aesthetic solutions designed to address visible signs of aging, including fine lines, wrinkles, loss of firmness, and skin rejuvenation.',
    details:
      'Focused on subtle, natural-looking rejuvenation that supports collagen renewal, facial harmony, and long-term skin vitality without overdone results.',
    image: '/images/proof/1x1/skin/04-facial-rejuvenation-vitality-after.jpg',
    aspectRatio: 1,
    proofGallery: [PROOF_CASES.skin04],
    focusAreas: ['Fine Lines & Wrinkles', 'Firmness & Lift', 'Collagen Rejuvenation'],
  },
  {
    id: 'semi-permanent-makeup',
    number: '04',
    title: 'Semi-Permanent Makeup',
    summary:
      'Enhance and define your natural features with carefully designed semi-permanent makeup solutions for a polished and refined appearance.',
    details:
      'Precision pigment work crafted to complement your natural bone structure and skin undertone for effortless everyday polish.',
    image: '/images/proof/1x1/skin/02-semi-permanent-brow-artistry-after.jpg',
    previewImage: '/images/proof/4x3/02-semi-permanent-brow-artistry-after.jpg',
    aspectRatio: 4 / 3,
    proofGallery: [PROOF_CASES.skin02, PROOF_CASES.skin03],
    focusAreas: ['Brow Microblading', 'Natural Lip Tint', 'Custom Pigment Matching'],
  },
  {
    id: 'skin-treatments',
    number: '05',
    title: 'Skin Treatments',
    summary:
      "Restore your skin's natural glow and improve concerns such as pigmentation, acne, scars, uneven tone, and skin texture.",
    details:
      'Every skin journey begins with a detailed clinical assessment of your skin barrier, tone, and underlying triggers so each protocol is tailored to restore clarity and balance.',
    image: '/images/proof/1x1/skin/01-acne-blemish-clearance-after.jpg',
    previewImage: '/images/proof/4x3/01-acne-blemish-clearance-after.jpg',
    aspectRatio: 1,
    proofGallery: [PROOF_CASES.skin01, PROOF_CASES.skin04],
    focusAreas: ['Pigmentation & Melasma', 'Acne & Scar Revision', 'Texture & Tone Renewal'],
  },
  {
    id: 'laser-treatments',
    number: '06',
    title: 'Laser Treatments',
    summary:
      'Modern laser-based treatments designed to address selected skin, hair, and aesthetic concerns with precision and professional guidance.',
    details:
      'Calibrated medical-grade laser protocols performed under professional supervision for targeted, predictable care.',
    image: '/images/proof/1x1/skin/05-pigmentation-laser-clearance-after.jpg',
    previewImage: '/images/proof/4x3/05-pigmentation-laser-clearance-after.jpg',
    wideImage: '/images/proof/16x9/05-pigmentation-laser-clearance-after.jpg',
    aspectRatio: 4 / 3,
    proofGallery: [PROOF_CASES.skin05, PROOF_CASES.skin07],
    focusAreas: ['Targeted Skin Resurfacing', 'Q-Switch Laser Care', 'Precision Pigment Care'],
  },
  {
    id: 'obesity-treatment',
    number: '07',
    title: 'Obesity Treatment',
    summary:
      'Personalized obesity and weight-management solutions focused on understanding individual needs and supporting healthier lifestyle and wellness goals.',
    details:
      'Structured, supportive wellness planning tailored to metabolic health, sustainable habits, and whole-body confidence.',
    image: '/images/proof/1x1/skin/08-body-contouring-80kg-to-63kg-after.jpg',
    previewImage: '/images/proof/4x3/08-body-contouring-80kg-to-63kg-after.jpg',
    wideImage: '/images/proof/16x9/08-body-contouring-80kg-to-63kg-after.jpg',
    aspectRatio: 4 / 3,
    proofGallery: [PROOF_CASES.skin08, PROOF_CASES.skin09],
    focusAreas: ['Inch-Loss Transformation', 'Metabolic Support', 'Sustainable Wellness'],
  },
  {
    id: 'acupuncture',
    number: '08',
    title: 'Acupuncture',
    summary:
      'Classical 14-meridian acupuncture led by Ms. Nivedha Priyadharshini, MD (Acu), for natural relief from chronic pain, migraines, stress, sleep, and hormonal imbalance.',
    details:
      'Begins with radial pulse mapping and tongue diagnostics before targeted bio-stimulation using 100% single-use sterile disposable needles.',
    image: '/images/holistic/authentic_acupuncture_needles.jpg',
    previewImage: '/images/holistic/authentic_acupuncture_needles.jpg',
    aspectRatio: 4 / 3,
    proofGallery: [
      {
        id: 'holistic-acu',
        title: 'Classical 14-Meridian Acupuncture',
        beforeImage: '/images/holistic/acu_treatment1.jpg',
        afterImage: '/images/holistic/authentic_acupuncture_needles.jpg',
        revealMode: 'fade',
        beforeLabel: 'Session Care',
        afterLabel: 'Meridian Therapy',
        aspectRatio: 4 / 3,
      },
    ],
    focusAreas: ['14-Meridian Needling', 'Pain & Migraine Relief', 'Pulse & Tongue Mapping'],
  },
  {
    id: 'counselling',
    number: '09',
    title: 'Counselling & Psychotherapy',
    summary:
      'Confidential 1-on-1 counselling and psychotherapy with Ms. Nivedha Priyadharshini (PG Diploma in Counselling & Psychotherapy) for anxiety, stress, and emotional well-being.',
    details:
      'Evidence-informed psychotherapy and nervous-system regulation in calm, private rooms—also available as integrated mind-body sessions alongside acupuncture.',
    image: '/images/holistic/counselling_sanctuary.jpg',
    previewImage: '/images/holistic/counselling_sanctuary.jpg',
    aspectRatio: 4 / 3,
    proofGallery: [
      {
        id: 'holistic-counselling',
        title: 'Private 1-on-1 Psychotherapy Suite',
        afterImage: '/images/holistic/counselling_sanctuary.jpg',
        revealMode: 'fade',
        aspectRatio: 4 / 3,
      },
    ],
    focusAreas: ['1-on-1 Psychotherapy', 'Stress & Anxiety Care', 'Mind-Body Integration'],
  },
  {
    id: 'physiotherapy',
    number: '10',
    title: 'Physiotherapy',
    summary:
      'Targeted musculoskeletal rehabilitation, posture correction, and mobility recovery designed to ease joint stiffness, neck/back pain, and muscular strain.',
    details:
      'Structured manual therapy and guided movement protocols tailored to restore strength, alignment, and pain-free daily function.',
    image: '/images/holistic/physiotherapy.jpg',
    previewImage: '/images/holistic/physiotherapy.jpg',
    aspectRatio: 4 / 3,
    proofGallery: [
      {
        id: 'holistic-physio',
        title: 'Musculoskeletal & Spine Rehabilitation',
        afterImage: '/images/holistic/physiotherapy.jpg',
        revealMode: 'fade',
        aspectRatio: 4 / 3,
      },
    ],
    focusAreas: ['Spine & Posture Care', 'Joint & Mobility Rehab', 'Pain Recovery'],
  },
  {
    id: 'general-physician',
    number: '11',
    title: 'General Physician',
    summary:
      'Comprehensive primary medical consultations, preventive health evaluations, and coordinated wellness management under experienced physician guidance.',
    details:
      'Thorough clinical screening for metabolic, nutritional, and lifestyle factors supporting both whole-body health and aesthetic recovery.',
    image: '/images/holistic/general_physician.jpg',
    previewImage: '/images/holistic/general_physician.jpg',
    aspectRatio: 4 / 3,
    proofGallery: [
      {
        id: 'holistic-physician',
        title: '1-on-1 Clinical Consultation',
        afterImage: '/images/holistic/general_physician.jpg',
        revealMode: 'fade',
        aspectRatio: 4 / 3,
      },
    ],
    focusAreas: ['Primary Consultations', 'Preventive Screening', 'Metabolic & Chronic Care'],
  },
  {
    id: 'reflexology',
    number: '12',
    title: 'Reflexology',
    summary:
      'Restorative pressure-point therapy targeting specific foot and meridian zones to improve circulation, release deep tension, and support natural balance.',
    details:
      'Calibrated therapeutic pressure techniques designed to complement physiotherapy, acupuncture, and holistic stress recovery.',
    image: '/images/holistic/reflexology.jpg',
    previewImage: '/images/holistic/reflexology.jpg',
    aspectRatio: 4 / 3,
    proofGallery: [
      {
        id: 'holistic-reflexology',
        title: 'Meridian & Pressure-Point Therapy',
        afterImage: '/images/holistic/reflexology.jpg',
        revealMode: 'fade',
        aspectRatio: 4 / 3,
      },
    ],
    focusAreas: ['Foot Pressure Points', 'Circulation Support', 'Deep Tension Release'],
  },
];

export const SERVICES: ServiceItem[] = (() => {
  const wp = getWpData()?.services;
  return wp && wp.length > 0 ? wp : DEFAULT_SERVICES;
})();

const DEFAULT_ABOUT_CONTENT = {
  headline: 'Skin, Hair and Aesthetic Clinic in Villivakkam, Chennai',
  intro:
    'Seira Wellness is a skin, hair and aesthetic clinic in Villivakkam, Chennai, co-founded by Mr. Kowser and Ms. Nivedha Priyadharshini. Our practice builds on over 20 years of hands-on experience in hair restoration, facial aesthetics, and skin care—starting in Mumbai in 2005 as KBC Clinic before expanding to Chennai as Seira Wellness, combining proven clinical protocols with acupuncture, counselling, physiotherapy, and general medical care.',
  missionTitle: 'Our Mission',
  mission:
    "At Seira Wellness, our mission is to provide personalized, ethical, and patient-focused aesthetic care using modern techniques, advanced technology, and professional expertise. We strive to understand every individual's unique concerns and deliver thoughtful treatment plans that enhance natural beauty, confidence, and overall well-being.",
  visionTitle: 'Our Vision',
  vision:
    'Our vision is to build a trusted destination for advanced aesthetic treatments where innovation, expertise, safety, and personalized care come together. We aspire to continuously evolve with advancements in aesthetic medicine while creating a comfortable and transparent experience for every patient who chooses Seira Wellness.',
  whyTitle: 'Why Choose Seira Wellness',
  whySubtitle:
    'Every individual deserves a treatment approach as unique as they are. We combine personalized attention, modern aesthetic solutions, and a patient-first approach.',
  eyebrow: 'About Seira Wellness · Villivakkam, Chennai',
  pageTitle: 'About Seira Wellness',
  storyTitle: 'From KBC Clinic Mumbai (2005) to Seira Wellness Chennai',
  storyImage: '/images/proof/4x3/clinic-interior-after.jpg',
};

export const ABOUT_CONTENT = (() => {
  const wp = getWpData()?.about;
  return {
    ...DEFAULT_ABOUT_CONTENT,
    ...(wp ?? {}),
  };
})();

const DEFAULT_WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Personalised Treatment Plans',
    description:
      'We take the time to understand your concerns, goals, and requirements before recommending a suitable treatment approach.',
  },
  {
    number: '02',
    title: 'Advanced Solutions',
    description:
      'We offer a comprehensive range of modern treatments for skin, hair, anti-aging, laser, and aesthetic concerns.',
  },
  {
    number: '03',
    title: 'Professional Expertise',
    description:
      'Our approach is guided by professional knowledge and a commitment to delivering thoughtful, responsible aesthetic care.',
  },
  {
    number: '04',
    title: 'Focus on Natural Results',
    description:
      'Our philosophy is centered on enhancing your natural features and creating balanced, refined results.',
  },
  {
    number: '05',
    title: 'Patient-Centred Care',
    description:
      'From your first consultation through every follow-up, we prioritize communication, comfort, and personalized attention.',
  },
  {
    number: '06',
    title: 'Comfortable Environment',
    description:
      'We aim to create a welcoming space where you can discuss your concerns openly and feel comfortable.',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = (() => {
  const wp = getWpData()?.about?.whyChooseItems;
  return wp && wp.length > 0 ? wp : DEFAULT_WHY_CHOOSE_ITEMS;
})();

const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'High-Density Frontal & Crown FUE (4,500 Grafts)',
    category: 'Hair Results',
    image: '/images/proof/4x5/hair/01-hair-restoration-4500-h2055-after.jpg',
    beforeImage: '/images/proof/4x5/hair/01-hair-restoration-4500-h2055-before.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before',
    afterLabel: 'After · 4,500 Grafts',
    aspectRatio: 0.8,
    caption: 'Advanced frontal & crown restoration delivering dense natural coverage.',
  },
  {
    id: 'g-2',
    title: 'Temporal & Hairline Reconstruction (4,000 Grafts)',
    category: 'Hair Results',
    image: '/images/proof/4x5/hair/02-hair-restoration-4000-h2057-after.jpg',
    beforeImage: '/images/proof/4x5/hair/02-hair-restoration-4000-h2057-before.jpg',
    revealMode: 'slider',
    beforeLabel: 'Before',
    afterLabel: 'After · 4,000 Grafts',
    aspectRatio: 0.8,
    caption: 'Receding temples rebuilt into a fuller, balanced natural hairline.',
  },
  {
    id: 'g-3',
    title: 'Vertex & Hairline Revival (3,500 Grafts)',
    category: 'Hair Results',
    image: '/images/proof/4x5/hair/03-hair-restoration-3500-h2059-after.jpg',
    beforeImage: '/images/proof/4x5/hair/03-hair-restoration-3500-h2059-before.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before',
    afterLabel: 'After · 3,500 Grafts',
    aspectRatio: 0.8,
    caption: 'Full frontal density restoration restoring natural styling volume.',
  },
  {
    id: 'g-4',
    title: 'Crown & Mid-Scalp Density (3,500 Grafts)',
    category: 'Hair Results',
    image: '/images/proof/4x5/hair/04-hair-restoration-3500-h2061-after.jpg',
    beforeImage: '/images/proof/4x5/hair/04-hair-restoration-3500-h2061-before.jpg',
    revealMode: 'slider',
    beforeLabel: 'Before · Thinning',
    afterLabel: 'After · 3,500 Grafts',
    aspectRatio: 0.8,
    caption: 'High-definition mid-scalp density restoration with crisp natural texture.',
  },
  {
    id: 'g-5',
    title: 'Architectural Hairline & Style Volume (4,000 Grafts)',
    category: 'Hair Results',
    image: '/images/proof/4x5/hair/06-hair-restoration-4000-maddy-after.jpg',
    beforeImage: '/images/proof/4x5/hair/06-hair-restoration-4000-maddy-before.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before',
    afterLabel: 'After · 4,000 Grafts',
    aspectRatio: 0.8,
    caption: 'Balanced frontal density design with natural facial framing.',
  },
  {
    id: 'g-6',
    title: 'Under-Eye & Facial Tone Renewal',
    category: 'Skin & Body',
    image: '/images/proof/4x5/skin/04-facial-rejuvenation-vitality-after.jpg',
    beforeImage: '/images/proof/4x5/skin/04-facial-rejuvenation-vitality-before.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before · Dull Tone',
    afterLabel: 'After · Radiant',
    aspectRatio: 0.8,
    caption: 'Targeted brightening protocol smoothing under-eye dullness and uneven tone.',
  },
  {
    id: 'g-7',
    title: 'Post-Program Silhouette & Radiance Renewal',
    category: 'Skin & Body',
    image: '/images/proof/4x5/skin/09-bridal-wellness-contour-after.jpg',
    beforeImage: '/images/proof/4x5/skin/09-bridal-wellness-contour-before.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before',
    afterLabel: 'After · Renewal',
    aspectRatio: 0.8,
    caption: 'Guided nutrition and body contouring program restoring poise and tone.',
  },
  {
    id: 'g-8',
    title: 'Active Acne & Post-Inflammatory Clearance',
    category: 'Skin & Body',
    image: '/images/proof/4x5/skin/01-acne-blemish-clearance-after.jpg',
    beforeImage: '/images/proof/4x5/skin/01-acne-blemish-clearance-before.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before · Breakouts',
    afterLabel: 'After · Clear Skin',
    aspectRatio: 0.8,
    caption: 'Multi-visit medical peel and laser protocol clearing cheek breakouts.',
  },
  {
    id: 'g-9',
    title: 'Dermal Pigment & Laser Spot Clearance',
    category: 'Skin & Body',
    image: '/images/proof/4x5/skin/05-pigmentation-laser-clearance-after.jpg',
    beforeImage: '/images/proof/4x5/skin/05-pigmentation-laser-clearance-before.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before · Pigment',
    afterLabel: 'After · Cleared',
    aspectRatio: 0.8,
    caption: 'Precision Q-switched laser clearance of localized periorbital pigmentation.',
  },
  {
    id: 'g-10',
    title: 'Metabolic & Body Contouring Program',
    category: 'Skin & Body',
    image: '/images/proof/4x5/skin/08-body-contouring-80kg-to-63kg-after.jpg',
    beforeImage: '/images/proof/4x5/skin/08-body-contouring-80kg-to-63kg-before.jpg',
    revealMode: 'slider',
    beforeLabel: 'Before',
    afterLabel: 'After',
    aspectRatio: 0.8,
    caption: 'Structured metabolic and body-contouring program with guided nutrition support.',
  },
  {
    id: 'g-11',
    title: 'Q-Switch Laser Clinical Suite',
    category: 'Clinic Space',
    image: '/images/clinic/laser-suite.jpg',
    aspectRatio: 1.33,
    caption: 'Medical-grade laser suite calibrated for pigmentation and hair reduction.',
  },
  {
    id: 'g-12',
    title: 'Seira Wellness Clinic Interior',
    category: 'Clinic Space',
    image: '/images/proof/4x5/clinic-interior.jpg',
    aspectRatio: 0.8,
    caption: 'Clinic reception and waiting lounge in Villivakkam, Chennai.',
  },
  {
    id: 'g-13',
    title: 'Private Consultation Suite',
    category: 'Clinic Space',
    image: '/images/clinic/consultation-suite.jpg',
    aspectRatio: 1.33,
    caption: 'Private consultation room for skin, hair, and aesthetic assessments.',
  },
  {
    id: 'g-14',
    title: 'Hair Restoration Procedure Room',
    category: 'Clinic Space',
    image: '/images/clinic/hair-restoration-suite.jpg',
    aspectRatio: 1.33,
    caption: 'Dedicated FUE hair restoration suite with surgical lighting and sterile tray setup.',
  },
  {
    id: 'g-15',
    title: 'Skin Therapy & Facial Room',
    category: 'Clinic Space',
    image: '/images/clinic/skin-therapy-room.jpg',
    aspectRatio: 1.33,
    caption: 'Calm dermatology treatment room equipped for facial and barrier-care sessions.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = (() => {
  const wp = getWpData()?.gallery;
  return wp && wp.length > 0 ? wp : DEFAULT_GALLERY_ITEMS;
})();

const DEFAULT_BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'understanding-hair-fall',
    title: 'Understanding Hair Fall: Common Causes & When to Seek Professional Advice',
    date: 'September 29, 2026',
    readTime: '4 min read',
    category: 'Hair & Scalp Care',
    excerpt:
      'Learn how to distinguish normal daily shedding from persistent hair thinning and why early scalp evaluation leads to better restoration outcomes.',
    image: '/images/proof/1x1/hair/03-hair-restoration-3500-h2059-after.jpg',
    beforeImage: '/images/proof/1x1/hair/03-hair-restoration-3500-h2059-before.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before',
    afterLabel: 'After · 3,500 Grafts',
    aspectRatio: 1,
    takeaways: [
      'Distinguish seasonal shedding from progressive follicle miniaturization.',
      'Early scalp evaluation identifies nutritional, stress, and hormonal triggers.',
      'Targeted restoration plans work best before follicle density declines.',
    ],
    body: [
      'Daily shedding is a normal part of the hair growth cycle, but noticeable thinning, widening parts, or persistent scalp discomfort often signal an underlying concern.',
      'Nutritional gaps, stress, hormonal shifts, and scalp health all influence follicle strength. Identifying the specific cause is essential before starting any treatment.',
      'At Seira Wellness, hair and scalp assessments guide personalized restoration plans designed around your individual hair density and wellness profile.',
    ],
  },
  {
    id: 'natural-facial-harmony',
    title: 'Facial Aesthetics: Prioritizing Natural Balance Over Over-Correction',
    date: 'November 02, 2026',
    readTime: '3 min read',
    category: 'Laser & Aesthetics',
    excerpt:
      'Why modern aesthetic medicine focuses on subtle facial proportions, refreshed contours, and preserving natural expression.',
    image: '/images/proof/16x9/03-lip-contour-rejuvenation-after.jpg',
    beforeImage: '/images/proof/16x9/03-lip-contour-rejuvenation-before.jpg',
    revealMode: 'slider',
    beforeLabel: 'Before',
    afterLabel: 'After · Hydrated',
    aspectRatio: 16 / 9,
    takeaways: [
      'Subtle structural support enhances natural proportions without stiffness.',
      'Conservative pacing lets your features settle naturally between visits.',
      'A patient-first consultation aligns outcomes with your everyday expression.',
    ],
    body: [
      'Thoughtful facial aesthetics is never about changing who you are—it is about restoring quiet balance, rested contours, and confidence in your natural features.',
      'By evaluating facial symmetry, skin elasticity, and dynamic movement together, our clinicians design conservative plans that respect natural expression.',
      'Whether refreshing under-eye fatigue or refining facial contours, paced, individualized care ensures results look effortless in any light.',
    ],
  },
  {
    id: 'anti-aging-skincare',
    title: 'Anti-Aging Skincare: How to Maintain Healthy-Looking Skin',
    date: 'September 29, 2026',
    readTime: '4 min read',
    category: 'Skin & Anti-Aging',
    excerpt:
      'Practical, evidence-informed ways to protect collagen, support your skin barrier, and choose clinical anti-aging treatments tailored to your skin.',
    image: '/images/proof/16x9/09-bridal-wellness-contour-after.jpg',
    beforeImage: '/images/proof/16x9/09-bridal-wellness-contour-before.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before',
    afterLabel: 'After · Renewal',
    aspectRatio: 16 / 9,
    takeaways: [
      'Daily broad-spectrum sun protection preserves existing collagen fibers.',
      'Barrier-first hydration prevents irritation before introducing clinical actives.',
      'Personalized protocols target fine lines and firmness without over-treating.',
    ],
    body: [
      'Healthy-looking skin over time relies on two fundamentals: protecting your existing skin barrier daily and addressing deeper structural changes thoughtfully.',
      'Consistent broad-spectrum sun protection, gentle cleansing, and barrier-supporting hydration form the foundation of every effective routine before introducing active clinical treatments.',
      'When fine lines, loss of firmness, or uneven tone become a concern, a personalized consultation helps match modern anti-aging procedures to your skin type and goals without over-treating.',
    ],
  },
  {
    id: 'laser-skin-precision',
    title: 'Laser Treatments Explained: Precision Care for Pigmentation & Texture',
    date: 'October 14, 2026',
    readTime: '3 min read',
    category: 'Laser & Aesthetics',
    excerpt:
      'How modern clinical laser systems target stubborn pigmentation, uneven tone, and unwanted hair while keeping surrounding skin calm and protected.',
    image: '/images/proof/16x9/05-pigmentation-laser-clearance-after.jpg',
    beforeImage: '/images/proof/16x9/05-pigmentation-laser-clearance-before.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before · Pigment',
    afterLabel: 'After · Cleared',
    aspectRatio: 16 / 9,
    takeaways: [
      'Modern wavelengths calibrate to individual skin tones for safer outcomes.',
      'Pre- and post-care hydration minimizes redness and accelerates recovery.',
      'Staged sessions deliver gradual, natural-looking clarity.',
    ],
    body: [
      'Modern laser technology is designed around precision—delivering controlled energy to targeted pigment or hair follicles while preserving the integrity of surrounding skin.',
      'Before any session, a thorough skin-tone and sensitivity evaluation determines the right wavelength and fluence so comfort and safety remain the priority.',
      'Paired with disciplined sun protection and soothing post-procedure barrier care, staged laser sessions steadily refine skin clarity and smoothness.',
    ],
  },
];

export const BLOG_ARTICLES: BlogArticle[] = (() => {
  const wp = getWpData();
  if (wp !== undefined) {
    return wp.posts ?? [];
  }
  return DEFAULT_BLOG_ARTICLES;
})();

export const HOME_COPY = (() => {
  const wp = getWpData()?.home;
  return {
    heroBadge: wp?.heroBadge || '20+ Years Experience · 5,000+ Patients · Villivakkam, Chennai',
    heroSubtitle:
      wp?.heroSubtitle ||
      'Personalized skin, hair restoration, and modern laser care in a calm clinical setting in Villivakkam, Chennai.',
    heroPrimaryCta: wp?.heroPrimaryCta || 'Book Consultation',
    heroSecondaryCta: wp?.heroSecondaryCta || 'Explore Treatments',
    bentoEyebrow: wp?.bentoEyebrow || 'Our Disciplines',
    bentoTitle: wp?.bentoTitle || 'Aesthetic Care, Designed Around You',
    philosophyEyebrow: wp?.philosophyEyebrow || 'Our Philosophy',
    philosophyTitle: wp?.philosophyTitle || 'Every individual deserves care as unique as they are.',
    ctaEyebrow: wp?.ctaEyebrow || 'Begin Your Journey',
    ctaTitle: wp?.ctaTitle || 'Ready for a personalized consultation?',
    ctaBody:
      wp?.ctaBody ||
      'Visit Seira Wellness in Villivakkam, Chennai or reserve your preferred time online.',
    ctaButton: wp?.ctaButton || 'Book Appointment',
    pendulumQuestions: wp?.pendulumQuestions,
  };
})();

export const SERVICES_PAGE_COPY = (() => {
  const wp = getWpData()?.servicesPage;
  return {
    eyebrow: wp?.eyebrow || '12 Clinical Disciplines · Villivakkam, Chennai',
    title: wp?.title || 'Aesthetic Care, Designed Around You',
    bookCtaPrefix: wp?.bookCtaPrefix || 'Book',
  };
})();

export const GALLERY_PAGE_COPY = (() => {
  const wp = getWpData()?.galleryPage;
  return {
    eyebrow: wp?.eyebrow || 'Clinic Spaces & Clinical Cases · Villivakkam, Chennai',
    titleLine1: wp?.titleLine1 || 'Clinic & Results',
    titleLine2: wp?.titleLine2 || 'Gallery',
  };
})();

export const BLOGS_PAGE_COPY = (() => {
  const wp = getWpData()?.blogsPage;
  return {
    eyebrow: wp?.eyebrow || 'Clinical Insights',
    title: wp?.title || 'Wellness & Aesthetic Journal',
    subtitle:
      wp?.subtitle ||
      'Evidence-informed articles on hair restoration, facial aesthetics, skin clarity, and holistic wellness.',
  };
})();

export const CONTACT_PAGE_COPY = (() => {
  const wp = getWpData()?.contactPage;
  return {
    eyebrow: wp?.eyebrow || 'Visit Us · Villivakkam, Chennai',
    title: wp?.title || 'Book Your Consultation in Villivakkam, Chennai',
    subtitle:
      wp?.subtitle ||
      'Reach our clinic team directly by phone, WhatsApp, or email—or reserve a slot at our Sidco Nagar, Villivakkam clinic.',
    formTitle: wp?.formTitle || 'Send an Enquiry',
    formSubtitle: wp?.formSubtitle || 'Our patient coordinator will reply within one clinic day.',
  };
})();
