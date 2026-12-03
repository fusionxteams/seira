export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string;
  image: string;
  proofGallery?: string[];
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
  takeaways: string[];
  body: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Clinic Space' | 'Hair Results' | 'Skin & Body';
  image: string;
  caption: string;
}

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
    image: '/images/proof/skin/01-acne-blemish-clearance.jpg',
    proofGallery: [
      '/images/proof/skin/01-acne-blemish-clearance.jpg',
      '/images/proof/skin/07-facial-radiance-skin-polish.jpg',
      '/images/proof/skin/05-pigmentation-laser-clearance.jpg',
    ],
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
    image: '/images/proof/skin/04-facial-rejuvenation-vitality.jpg',
    proofGallery: [
      '/images/proof/skin/04-facial-rejuvenation-vitality.jpg',
      '/images/proof/skin/07-facial-radiance-skin-polish.jpg',
      '/images/proof/skin/03-lip-contour-rejuvenation.jpg',
    ],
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
    image: '/images/proof/hair/01-hair-restoration-2000-grafts.jpg',
    proofGallery: [
      '/images/proof/hair/01-hair-restoration-2000-grafts.jpg',
      '/images/proof/hair/02-hair-restoration-5500-grafts.jpg',
      '/images/proof/hair/03-hair-restoration-4500-grafts.jpg',
      '/images/proof/hair/04-hair-restoration-4000-grafts.jpg',
      '/images/proof/hair/05-hair-restoration-5000-grafts.jpg',
      '/images/proof/hair/06-hair-restoration-3000-grafts.jpg',
      '/images/proof/hair/07-hair-restoration-5500-abhishek.jpg',
      '/images/proof/hair/08-hair-restoration-5000-anuj.jpg',
      '/images/proof/hair/09-hair-restoration-4000-maddy.jpg',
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
    image: '/images/proof/skin/03-lip-contour-rejuvenation.jpg',
    proofGallery: [
      '/images/proof/skin/03-lip-contour-rejuvenation.jpg',
      '/images/proof/skin/08-body-contouring-80kg-to-63kg.jpg',
      '/images/proof/skin/06-wellness-facial-sculpting.jpg',
    ],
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
    image: '/images/proof/skin/02-semi-permanent-brow-artistry.jpg',
    proofGallery: [
      '/images/proof/skin/02-semi-permanent-brow-artistry.jpg',
      '/images/proof/skin/03-lip-contour-rejuvenation.jpg',
    ],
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
    image: '/images/proof/skin/05-pigmentation-laser-clearance.jpg',
    proofGallery: [
      '/images/proof/skin/05-pigmentation-laser-clearance.jpg',
      '/images/proof/skin/01-acne-blemish-clearance.jpg',
    ],
    focusAreas: ['Targeted Skin Resurfacing', 'Laser Hair Reduction', 'Precision Pigment Care'],
  },
  {
    id: 'obesity-treatment',
    number: '07',
    title: 'Obesity Treatment',
    summary:
      'Personalized obesity and weight-management solutions focused on understanding individual needs and supporting healthier lifestyle and wellness goals.',
    details:
      'Structured, supportive wellness planning tailored to metabolic health, sustainable habits, and whole-body confidence.',
    image: '/images/proof/skin/08-body-contouring-80kg-to-63kg.jpg',
    proofGallery: [
      '/images/proof/skin/08-body-contouring-80kg-to-63kg.jpg',
      '/images/proof/skin/06-wellness-facial-sculpting.jpg',
      '/images/proof/skin/09-bridal-wellness-contour.jpg',
    ],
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
    image: '/images/clinic-interior.jpeg',
    caption: 'A calm, welcoming clinical sanctuary in Villivakkam, Chennai.',
  },
  {
    id: 'g-2',
    title: 'Hairline & Temple FUE (2,000 Grafts)',
    category: 'Hair Results',
    image: '/images/proof/hair/01-hair-restoration-2000-grafts.jpg',
    caption: 'Stage-3 receding hairline restored with dense, natural temple framing.',
  },
  {
    id: 'g-3',
    title: 'Active Acne & Post-Inflammatory Clearance',
    category: 'Skin & Body',
    image: '/images/proof/skin/01-acne-blemish-clearance.jpg',
    caption: 'Multi-visit medical peel and laser protocol clearing cheek breakouts.',
  },
  {
    id: 'g-4',
    title: 'Full Scalp & Crown Density (5,500 Grafts)',
    category: 'Hair Results',
    image: '/images/proof/hair/02-hair-restoration-5500-grafts.jpg',
    caption: 'Grade-V thinning rebuilt across frontal zone, mid-scalp, and crown.',
  },
  {
    id: 'g-5',
    title: 'Microblading & Precision Brow Architecture',
    category: 'Skin & Body',
    image: '/images/proof/skin/02-semi-permanent-brow-artistry.jpg',
    caption: 'Hair-stroke pigment mapping transforming sparse brows into balanced arches.',
  },
  {
    id: 'g-6',
    title: 'Architectural Hairline & Style Volume (4,000 Grafts)',
    category: 'Hair Results',
    image: '/images/proof/hair/09-hair-restoration-4000-maddy.jpg',
    caption: 'High-definition hairline design restoring full styling volume and density.',
  },
  {
    id: 'g-7',
    title: 'Under-Eye Renewal & Facial Tightening',
    category: 'Skin & Body',
    image: '/images/proof/skin/04-facial-rejuvenation-vitality.jpg',
    caption: 'Non-surgical rejuvenation softening fatigue and restoring facial firmness.',
  },
  {
    id: 'g-8',
    title: 'Dermal Pigment & Laser Spot Clearance',
    category: 'Skin & Body',
    image: '/images/proof/skin/05-pigmentation-laser-clearance.jpg',
    caption: 'Precision Q-switched laser clearance of localized periorbital pigmentation.',
  },
  {
    id: 'g-9',
    title: 'Vertex & Frontal Density (5,500 Grafts)',
    category: 'Hair Results',
    image: '/images/proof/hair/07-hair-restoration-5500-abhishek.jpg',
    caption: 'Extensive frontal and crown reconstruction with natural directional flow.',
  },
  {
    id: 'g-10',
    title: "Cupid's Bow Lift & Lip Hydration",
    category: 'Skin & Body',
    image: '/images/proof/skin/03-lip-contour-rejuvenation.jpg',
    caption: 'Subtle border definition and hydration restoring balanced lip contour.',
  },
  {
    id: 'g-11',
    title: 'Guided Inch Loss (80 kg to 63 kg)',
    category: 'Skin & Body',
    image: '/images/proof/skin/08-body-contouring-80kg-to-63kg.jpg',
    caption: 'Doctor-guided metabolic & contour program delivering a 17 kg transformation.',
  },
  {
    id: 'g-12',
    title: 'Precision Hairline Thickening (4,000 Grafts)',
    category: 'Hair Results',
    image: '/images/proof/hair/04-hair-restoration-4000-grafts.jpg',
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
    image: '/images/proof/skin/04-facial-rejuvenation-vitality.jpg',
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
    image: '/images/proof/hair/01-hair-restoration-2000-grafts.jpg',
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
    image: '/images/proof/skin/05-pigmentation-laser-clearance.jpg',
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
    image: '/images/proof/skin/03-lip-contour-rejuvenation.jpg',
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
