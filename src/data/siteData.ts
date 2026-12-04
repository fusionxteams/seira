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
    title: 'Hairline & Temple FUE (2,000 Grafts)',
    beforeImage: '/images/proof/1x1/hair/01-hair-restoration-2000-grafts-before.jpg',
    afterImage: '/images/proof/1x1/hair/01-hair-restoration-2000-grafts-after.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before',
    afterLabel: 'After · 2,000 Grafts',
    aspectRatio: 1,
  },
  hair02: {
    id: 'hair-02',
    title: 'Full Scalp & Crown Density (5,500 Grafts)',
    beforeImage: '/images/proof/1x1/hair/02-hair-restoration-5500-grafts-before.jpg',
    afterImage: '/images/proof/1x1/hair/02-hair-restoration-5500-grafts-after.jpg',
    revealMode: 'slider',
    beforeLabel: 'Before',
    afterLabel: 'After · 5,500 Grafts',
    aspectRatio: 1,
  },
  hair03: {
    id: 'hair-03',
    title: 'Vertex & Hairline Revival (4,500 Grafts)',
    beforeImage: '/images/proof/1x1/hair/03-hair-restoration-4500-grafts-before.jpg',
    afterImage: '/images/proof/1x1/hair/03-hair-restoration-4500-grafts-after.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before',
    afterLabel: 'After · 4,500 Grafts',
    aspectRatio: 1,
  },
  hair04: {
    id: 'hair-04',
    title: 'Precision Hairline Thickening (4,000 Grafts)',
    beforeImage: '/images/proof/1x1/hair/04-hair-restoration-4000-grafts-before.jpg',
    afterImage: '/images/proof/1x1/hair/04-hair-restoration-4000-grafts-after.jpg',
    revealMode: 'slider',
    beforeLabel: 'Before · Marking',
    afterLabel: 'After · 4,000 Grafts',
    aspectRatio: 1,
  },
  hair05: {
    id: 'hair-05',
    title: 'High-Volume Frontal & Mid-Scalp (5,000 Grafts)',
    beforeImage: '/images/proof/1x1/hair/05-hair-restoration-5000-grafts-before.jpg',
    afterImage: '/images/proof/1x1/hair/05-hair-restoration-5000-grafts-after.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before',
    afterLabel: 'After · 5,000 Grafts',
    aspectRatio: 1,
  },
  hair06: {
    id: 'hair-06',
    title: 'Crown & Frontal Reconstruction (5,500 Grafts)',
    beforeImage: '/images/proof/1x1/hair/06-hair-restoration-3000-grafts-before.jpg',
    afterImage: '/images/proof/1x1/hair/06-hair-restoration-3000-grafts-after.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before',
    afterLabel: 'After · 5,500 Grafts',
    aspectRatio: 1,
  },
  hair07: {
    id: 'hair-07',
    title: 'Vertex & Frontal Transformation (5,500 Grafts)',
    beforeImage: '/images/proof/1x1/hair/07-hair-restoration-5500-abhishek-before.jpg',
    afterImage: '/images/proof/1x1/hair/07-hair-restoration-5500-abhishek-after.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before',
    afterLabel: 'After · 5,500 Grafts',
    aspectRatio: 1,
  },
  hair08: {
    id: 'hair-08',
    title: 'Dense Frontal Restoration (5,000 Grafts)',
    beforeImage: '/images/proof/1x1/hair/08-hair-restoration-5000-anuj-before.jpg',
    afterImage: '/images/proof/1x1/hair/08-hair-restoration-5000-anuj-after.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before',
    afterLabel: 'After · 5,000 Grafts',
    aspectRatio: 1,
  },
  hair09: {
    id: 'hair-09',
    title: 'Architectural Hairline & Style Volume (4,000 Grafts)',
    beforeImage: '/images/proof/1x1/hair/09-hair-restoration-4000-maddy-before.jpg',
    afterImage: '/images/proof/1x1/hair/09-hair-restoration-4000-maddy-after.jpg',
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
    title: 'Cheek Pigment & Tone Renewal',
    beforeImage: '/images/proof/1x1/skin/04-facial-rejuvenation-vitality-before.jpg',
    afterImage: '/images/proof/1x1/skin/04-facial-rejuvenation-vitality-after.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before · Pigment',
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
  skin06: {
    id: 'skin-06',
    title: 'Guided Weight Wellness & Jawline Definition',
    beforeImage: '/images/proof/1x1/skin/06-wellness-facial-sculpting-before.jpg',
    afterImage: '/images/proof/1x1/skin/06-wellness-facial-sculpting-after.jpg',
    revealMode: 'slider',
    beforeLabel: 'Before',
    afterLabel: 'After · Sculpted',
    aspectRatio: 1,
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

export const CLINIC_INFO = {
  name: 'Seira Wellness',
  tagline: 'Advanced Care for Skin, Hair & Beauty',
  phone: '+91 84520 70757',
  email: 'enquiry@seirawellness.com',
  hours: 'Mon – Sat · 10AM to 8PM',
  address: 'A1 97, 4th St, Sidco Nagar, Villivakkam, Chennai, Tamil Nadu 600049',
  copyright: '© 2026 Seira Wellness — All Rights Reserved.',
};

export const CLINIC_STATS = [
  { value: '10+', label: 'Years of Experience' },
  { value: '5K+', label: 'Patients Treated' },
  { value: '15+', label: 'Advanced Treatments' },
  { value: '96%', label: 'Patient Satisfaction' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'skin-treatments',
    number: '01',
    title: 'Skin Treatments',
    summary:
      "Restore your skin's natural glow and improve concerns such as pigmentation, acne, scars, uneven tone, and skin texture.",
    details:
      'Every skin journey begins with a detailed clinical assessment of your skin barrier, tone, and underlying triggers so each protocol is tailored to restore clarity and balance.',
    image: '/images/proof/1x1/skin/01-acne-blemish-clearance-after.jpg',
    aspectRatio: 1,
    proofGallery: [PROOF_CASES.skin01, PROOF_CASES.skin04],
    focusAreas: ['Pigmentation & Melasma', 'Acne & Scar Revision', 'Texture & Tone Renewal'],
  },
  {
    id: 'anti-aging-solutions',
    number: '02',
    title: 'Anti-Aging Solutions',
    summary:
      'Advanced aesthetic solutions designed to address visible signs of aging, including fine lines, wrinkles, loss of firmness, and skin rejuvenation.',
    details:
      'Focused on subtle, natural-looking rejuvenation that supports collagen renewal, facial harmony, and long-term skin vitality without overdone results.',
    image: '/images/proof/1x1/skin/04-facial-rejuvenation-vitality-after.jpg',
    aspectRatio: 1,
    proofGallery: [PROOF_CASES.skin04, PROOF_CASES.skin01],
    focusAreas: ['Fine Lines & Wrinkles', 'Firmness & Lift', 'Collagen Rejuvenation'],
  },
  {
    id: 'hair-treatments',
    number: '03',
    title: 'Hair Treatments',
    summary:
      'Personalized solutions for hair fall, thinning, hair loss, scalp concerns, and hair restoration, based on your individual requirements.',
    details:
      'Root-cause scalp diagnostics paired with targeted hair restoration therapies and FUE transplantation designed to strengthen follicles and support natural density.',
    image: '/images/proof/1x1/hair/04-hair-restoration-4000-grafts-after.jpg',
    aspectRatio: 1,
    proofGallery: [
      PROOF_CASES.hair04,
      PROOF_CASES.hair03,
      PROOF_CASES.hair06,
      PROOF_CASES.hair02,
      PROOF_CASES.hair01,
      PROOF_CASES.hair05,
      PROOF_CASES.hair07,
      PROOF_CASES.hair08,
      PROOF_CASES.hair09,
    ],
    focusAreas: ['FUE Hair Restoration', 'Scalp Density Support', 'Hairline Architecture'],
  },
  {
    id: 'cosmetic-surgery',
    number: '04',
    title: 'Cosmetic Surgery',
    summary:
      'A range of cosmetic procedures designed to enhance selected facial and body features while taking your individual goals and expectations into consideration.',
    details:
      'Guided by ethical consultation, safety standards, and proportional aesthetics to deliver balanced, refined outcomes.',
    image: '/images/proof/1x1/skin/06-wellness-facial-sculpting-after.jpg',
    previewImage: '/images/proof/4x3/03-lip-contour-rejuvenation-after.jpg',
    aspectRatio: 4 / 3,
    proofGallery: [PROOF_CASES.skin03, PROOF_CASES.skin08, PROOF_CASES.skin09],
    focusAreas: ['Facial Contouring', 'Body Refinement', 'Individualized Planning'],
  },
  {
    id: 'semi-permanent-makeup',
    number: '05',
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
];

export const ABOUT_CONTENT = {
  headline: 'Where Advanced Aesthetics Meet Personalized Care',
  intro:
    'At Seira Wellness, we believe that true beauty is about feeling confident in your own skin. Our approach combines advanced aesthetic treatments, modern technology, and personalized care to help you achieve your individual beauty and wellness goals. From skin and hair treatments to facial aesthetics, anti-aging solutions, and advanced procedures, we focus on understanding your concerns before recommending a treatment approach that is right for you.',
  missionTitle: 'Our Mission',
  mission:
    "At Seira Wellness, our mission is to provide personalized, ethical, and patient-focused aesthetic care using modern techniques, advanced technology, and professional expertise. We strive to understand every individual's unique concerns and deliver thoughtful treatment plans that enhance natural beauty, confidence, and overall well-being.",
  visionTitle: 'Our Vision',
  vision:
    'Our vision is to build a trusted destination for advanced aesthetic treatments where innovation, expertise, safety, and personalized care come together. We aspire to continuously evolve with advancements in aesthetic medicine while creating a comfortable and transparent experience for every patient who chooses Seira Wellness.',
  whyTitle: 'Why Choose Seira Wellness',
  whySubtitle:
    'Every individual deserves a treatment approach as unique as they are. We combine personalized attention, modern aesthetic solutions, and a patient-first approach.',
};

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Best Treatment Plans',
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
    title: 'Comfort Environment',
    description:
      'We aim to create a welcoming space where you can discuss your concerns openly and feel comfortable.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Seira Wellness Clinic Interior',
    category: 'Clinic Space',
    image: '/images/proof/4x5/clinic-interior.jpg',
    aspectRatio: 0.8,
    caption: 'A calm, welcoming clinical sanctuary in Villivakkam, Chennai.',
  },
  {
    id: 'g-2',
    title: 'Hairline & Temple FUE (6,000 Grafts)',
    category: 'Hair Results',
    image: '/images/proof/4x5/hair/01-hair-restoration-2000-grafts-after.jpg',
    beforeImage: '/images/proof/4x5/hair/01-hair-restoration-2000-grafts-before.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before',
    afterLabel: 'After · Restored',
    aspectRatio: 0.8,
    caption: 'Stage-3 receding hairline restored with dense, natural temple framing.',
  },
  {
    id: 'g-3',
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
    id: 'g-4',
    title: 'Full Scalp & Crown Density (5,500 Grafts)',
    category: 'Hair Results',
    image: '/images/proof/4x5/hair/02-hair-restoration-5500-grafts-after.jpg',
    beforeImage: '/images/proof/4x5/hair/02-hair-restoration-5500-grafts-before.jpg',
    revealMode: 'slider',
    beforeLabel: 'Before',
    afterLabel: 'After · 5,500 Grafts',
    aspectRatio: 0.8,
    caption: 'Grade-V thinning rebuilt across frontal zone, mid-scalp, and crown.',
  },
  {
    id: 'g-5',
    title: 'Q-Switch Laser Clinical Suite',
    category: 'Clinic Space',
    image: '/images/proof/4x5/skin/07-qswitch-laser-resurfacing-after.jpg',
    aspectRatio: 0.8,
    caption: 'Doctor-supervised medical laser toning and skin clarity session.',
  },
  {
    id: 'g-6',
    title: 'Vertex & Hairline Revival (4,500 Grafts)',
    category: 'Hair Results',
    image: '/images/proof/4x5/hair/03-hair-restoration-4500-grafts-after.jpg',
    beforeImage: '/images/proof/4x5/hair/03-hair-restoration-4500-grafts-before.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before',
    afterLabel: 'After · 4,500 Grafts',
    aspectRatio: 0.8,
    caption: 'Full frontal density restoration restoring natural styling volume.',
  },
  {
    id: 'g-7',
    title: 'Cheek Pigment & Tone Renewal',
    category: 'Skin & Body',
    image: '/images/proof/4x5/skin/04-facial-rejuvenation-vitality-after.jpg',
    beforeImage: '/images/proof/4x5/skin/04-facial-rejuvenation-vitality-before.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before · Pigment',
    afterLabel: 'After · Radiant',
    aspectRatio: 0.8,
    caption: 'Targeted brightening protocol smoothing blotchy pigmentation and uneven tone.',
  },
  {
    id: 'g-8',
    title: 'Crown & Frontal Reconstruction (5,500 Grafts)',
    category: 'Hair Results',
    image: '/images/proof/4x5/hair/06-hair-restoration-3000-grafts-after.jpg',
    beforeImage: '/images/proof/4x5/hair/06-hair-restoration-3000-grafts-before.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before',
    afterLabel: 'After · 5,500 Grafts',
    aspectRatio: 0.8,
    caption: 'Natural frontal whorl and thick crown growth tailored to facial framing.',
  },
  {
    id: 'g-9',
    title: 'Guided Weight Wellness & Jawline Definition',
    category: 'Skin & Body',
    image: '/images/proof/4x5/skin/06-wellness-facial-sculpting-after.jpg',
    beforeImage: '/images/proof/4x5/skin/06-wellness-facial-sculpting-before.jpg',
    revealMode: 'slider',
    beforeLabel: 'Before',
    afterLabel: 'After · Sculpted',
    aspectRatio: 0.8,
    caption: 'Progressive facial slimming and jawline refinement under clinical guidance.',
  },
  {
    id: 'g-10',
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
    id: 'g-11',
    title: 'Guided Inch Loss (80 kg to 63 kg)',
    category: 'Skin & Body',
    image: '/images/proof/4x5/skin/08-body-contouring-80kg-to-63kg-after.jpg',
    beforeImage: '/images/proof/4x5/skin/08-body-contouring-80kg-to-63kg-before.jpg',
    revealMode: 'slider',
    beforeLabel: 'Before · 80 kg',
    afterLabel: 'After · 63 kg',
    aspectRatio: 0.8,
    caption: 'Doctor-guided metabolic & contour program delivering a 17 kg transformation.',
  },
  {
    id: 'g-12',
    title: 'Precision Hairline Thickening (4,000 Grafts)',
    category: 'Hair Results',
    image: '/images/proof/4x5/hair/04-hair-restoration-4000-grafts-after.jpg',
    beforeImage: '/images/proof/4x5/hair/04-hair-restoration-4000-grafts-before.jpg',
    revealMode: 'slider',
    beforeLabel: 'Before · Marking',
    afterLabel: 'After · 4,000 Grafts',
    aspectRatio: 0.8,
    caption: 'Balanced frontal density design with natural facial framing.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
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
    id: 'understanding-hair-fall',
    title: 'Understanding Hair Fall: Common Causes & When to Seek Professional Advice',
    date: 'September 29, 2026',
    readTime: '4 min read',
    category: 'Hair & Scalp Care',
    excerpt:
      'Learn how to distinguish normal daily shedding from persistent hair thinning and why early scalp evaluation leads to better restoration outcomes.',
    image: '/images/proof/1x1/hair/03-hair-restoration-4500-grafts-after.jpg',
    beforeImage: '/images/proof/1x1/hair/03-hair-restoration-4500-grafts-before.jpg',
    revealMode: 'fade',
    beforeLabel: 'Before',
    afterLabel: 'After · 4,500 Grafts',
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
];
