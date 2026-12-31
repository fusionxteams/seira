export interface TreatmentFaq {
  question: string;
  answer: string;
}

export interface TreatmentDetail {
  seoTitle: string;
  seoDescription: string;
  whoFor: string[];
  steps: string[];
  sessions: string;
  recovery: string;
  risks: string;
  performedBy: string;
  faqs: TreatmentFaq[];
}

export const TREATMENT_DETAILS: Record<string, TreatmentDetail> = {
  'hair-treatments': {
    seoTitle: 'Hair Treatments & FUE Restoration in Villivakkam, Chennai | Seira Wellness',
    seoDescription:
      'Hair fall assessment, scalp density support, and FUE hair restoration in Villivakkam, Chennai. Learn who it is for, steps, sessions, recovery, and risks.',
    whoFor: [
      'Men and women experiencing progressive hair thinning, receding hairlines, or crown density loss.',
      'Individuals with early-stage hair fall seeking non-surgical scalp care and follicle support.',
      'Candidates with stable donor density looking for FUE hairline reconstruction.',
    ],
    steps: [
      'Scalp and follicle density assessment using visual mapping and hair-fall history.',
      'Personalised treatment plan outlining non-surgical scalp therapy or FUE graft placement.',
      'Procedure execution in a sterile suite with local numbing when FUE is performed.',
      'Scheduled post-care washes, scalp check-ins, and progress reviews.',
    ],
    sessions:
      'Non-surgical scalp protocols typically run over 4–6 sessions spaced 2–4 weeks apart. FUE hair restoration is generally completed in 1–2 planned procedure days depending on graft count.',
    recovery:
      'Non-surgical scalp sessions have minimal downtime—most clients resume daily routines the same day. After FUE, mild redness and tiny scabs settle within 7–10 days, with visible growth developing gradually over 4–9 months.',
    risks:
      'Temporary scalp tenderness, mild swelling, redness, or transient shedding ("shock loss") can occur and is discussed in detail during assessment before any procedure.',
    performedBy:
      'Planned and supervised by Mr. Kowser (Co-Founder, 20+ years aesthetic & hair restoration heritage from KBC Clinic Mumbai) alongside our trained hair restoration team.',
    faqs: [
      {
        question: 'Do I need a hair transplant, or can hair fall be managed without surgery?',
        answer:
          'Not everyone needs FUE. Early thinning often responds to targeted scalp care and nutritional/lifestyle guidance, which we evaluate during your initial assessment.',
      },
      {
        question: 'When do FUE results start becoming visible?',
        answer:
          'New hair growth typically begins around months 3–4 and continues thickening through months 9–12.',
      },
      {
        question: 'Is the FUE procedure painful?',
        answer:
          'Local anaesthesia is used during FUE so discomfort is kept minimal; mild soreness afterward settles within a few days.',
      },
    ],
  },
  'skin-treatments': {
    seoTitle: 'Acne & Skin Treatments in Villivakkam, Chennai | Seira Wellness',
    seoDescription:
      'Clinical skin assessments and treatments for acne, post-acne marks, uneven tone, and barrier repair in Villivakkam, Chennai.',
    whoFor: [
      'Individuals dealing with recurring acne, clogged pores, or post-inflammatory marks.',
      'Clients with uneven skin texture, dullness, or sensitive, dehydrated skin barriers.',
      'Anyone wanting a structured, non-aggressive skin care plan tailored to Indian skin tones.',
    ],
    steps: [
      'Detailed skin type, barrier health, and trigger evaluation.',
      'Gentle cleansing and preparation tailored to sensitivity.',
      'Targeted clinical peel, extraction, or hydration infusion protocol.',
      'Sun-protection and home barrier-care guidance between visits.',
    ],
    sessions:
      'Typically 4–6 sessions spaced 2–3 weeks apart, adjusted based on skin response and acne activity.',
    recovery:
      'Minimal downtime. Mild pinkness or light flaking after a clinical peel usually resolves within 24–72 hours; strict daily sunscreen is advised.',
    risks:
      'Temporary dryness, mild redness, or transient purging can occur with active acne protocols. Patch testing is used for sensitive skin.',
    performedBy:
      'Conducted by our trained aesthetic and skin-care practitioners under clinic protocols established from our 20+ years of clinical skin experience.',
    faqs: [
      {
        question: 'Can active acne and acne marks be addressed together?',
        answer:
          'We first calm active breakouts and protect the skin barrier, then gradually target residual marks and uneven texture.',
      },
      {
        question: 'Will I need to stop my current skincare products?',
        answer:
          'Yes, strong retinoids or exfoliants are usually paused 3–5 days before an in-clinic peel or resurfacing session.',
      },
    ],
  },
  'laser-treatments': {
    seoTitle: 'Pigmentation & Laser Treatments in Villivakkam, Chennai | Seira Wellness',
    seoDescription:
      'Q-switched laser toning for pigmentation and targeted laser hair reduction in Villivakkam, Chennai. Steps, sessions, recovery, and safety.',
    whoFor: [
      'Clients with sun spots, melasma-related uneven tone, or post-acne hyperpigmentation.',
      'Men and women seeking long-term reduction of unwanted facial or body hair.',
      'Individuals looking for calibrated energy settings suited to melanin-rich skin.',
    ],
    steps: [
      'Skin-tone and pigment/hair-thickness assessment with patch check when needed.',
      'Protective eyewear placement and cooling gel application.',
      'Calibrated Q-switched or diode laser passes over the target area.',
      'Post-laser soothing serum and broad-spectrum sunscreen application.',
    ],
    sessions:
      'Laser toning for pigmentation typically requires 4–8 sessions every 2–3 weeks; laser hair reduction usually involves 6–8 sessions spaced 4–6 weeks apart.',
    recovery:
      'Most clients return to work immediately. Mild warmth or redness fades within a few hours; direct sun exposure should be avoided for 48–72 hours.',
    risks:
      'Temporary redness, mild warmth, or rare pigmentary shifts if sun protection is skipped. Parameters are conservatively calibrated for Indian skin types.',
    performedBy:
      'Performed by certified laser practitioners following Seira Wellness safety and calibration protocols.',
    faqs: [
      {
        question: 'Is laser toning safe for darker Indian skin tones?',
        answer:
          'Yes, when performed with conservative fluence settings and strict post-session sun care. We assess your skin tone before setting energy levels.',
      },
      {
        question: 'How should I prepare before laser hair reduction?',
        answer:
          'Shave the area 24 hours prior and avoid waxing or threading between sessions so the follicle root remains intact for the laser.',
      },
    ],
  },
  'anti-aging-solutions': {
    seoTitle: 'Anti-Aging & Skin Rejuvenation in Villivakkam, Chennai | Seira Wellness',
    seoDescription:
      'Non-surgical anti-aging care for fine lines, firmness, and collagen support in Villivakkam, Chennai. Sessions, recovery, and common questions.',
    whoFor: [
      'Adults noticing early fine lines, loss of skin elasticity, or tired facial contours.',
      'Clients seeking gradual, natural-looking rejuvenation without an overdone appearance.',
      'Individuals looking to support long-term collagen renewal and skin hydration.',
    ],
    steps: [
      'Facial laxity, volume balance, and skin-quality assessment.',
      'Selection of collagen-stimulating, hydration, or tightening protocols.',
      'Controlled in-clinic session focused on comfort and precision.',
      'Maintenance skincare and follow-up review schedule.',
    ],
    sessions:
      'Typically 3–6 sessions spaced 3–4 weeks apart, with periodic maintenance reviews every few months.',
    recovery:
      'Minimal to no downtime for non-surgical tightening and hydration protocols; mild tightness or redness settles within 24 hours.',
    risks:
      'Temporary mild swelling, warmth, or tenderness in treated zones. Realistic expectations and suitability are reviewed beforehand.',
    performedBy:
      'Delivered by our aesthetic care team with protocols guided by Mr. Kowser’s 20+ years of clinical aesthetics experience.',
    faqs: [
      {
        question: 'Will my face look unnatural or stiff?',
        answer:
          'No. Our focus is subtle collagen support and skin quality rather than dramatic or overfilled changes.',
      },
      {
        question: 'What age is appropriate to start anti-aging care?',
        answer:
          'Most clients begin preventive collagen and barrier care in their late 20s to 40s, tailored to their skin condition rather than age alone.',
      },
    ],
  },
  'cosmetic-surgery': {
    seoTitle: 'Cosmetic Surgery Consultations in Villivakkam, Chennai | Seira Wellness',
    seoDescription:
      'Ethical cosmetic surgery consultations for facial and body harmony in Villivakkam, Chennai. Process, recovery, and considerations.',
    whoFor: [
      'Adults considering targeted facial or body contouring after thorough assessment.',
      'Clients seeking realistic expectations, safety-first planning, and proportional outcomes.',
    ],
    steps: [
      'Detailed anatomical and goal-alignment consultation.',
      'Medical fitness screening and pre-procedure planning.',
      'Scheduled procedure with qualified surgical partners.',
      'Structured post-procedure follow-up and recovery monitoring.',
    ],
    sessions: 'Single planned procedure with multiple pre- and post-procedure follow-up visits.',
    recovery:
      'Varies by procedure from 1–3 weeks of social downtime; detailed written recovery milestones are provided prior to scheduling.',
    risks:
      'As with any surgical procedure, swelling, bruising, scarring, or asymmetry risks exist and are reviewed candidly before consent.',
    performedBy:
      'Coordinated with qualified surgical specialists following comprehensive pre-operative evaluation.',
    faqs: [
      {
        question: 'Is a consultation required before deciding on a procedure?',
        answer:
          'Yes, every surgical option begins with an in-person assessment to confirm suitability and discuss non-surgical alternatives if appropriate.',
      },
    ],
  },
  'semi-permanent-makeup': {
    seoTitle: 'Semi-Permanent Makeup & Microblading in Villivakkam, Chennai | Seira Wellness',
    seoDescription:
      'Custom brow microblading and lip tint artistry in Villivakkam, Chennai. Steps, healing timeline, and aftercare.',
    whoFor: [
      'Clients with sparse eyebrows or uneven brow symmetry wanting effortless daily definition.',
      'Individuals seeking subtle lip-tone enhancement matched to their natural undertone.',
    ],
    steps: [
      'Facial symmetry mapping and pigment shade selection.',
      'Topical numbing application for comfort.',
      'Precision hair-stroke microblading or shading using sterile single-use cartridges.',
      'Aftercare balm guidance and scheduled touch-up visit.',
    ],
    sessions: '1 initial session followed by 1 perfecting touch-up session at 4–6 weeks.',
    recovery:
      'Pigment appears slightly darker for 4–5 days, followed by light flaking over days 6–10 before settling into its soft healed tone.',
    risks:
      'Temporary mild redness, uneven pigment retention before touch-up, or rare sensitivity; a patch test is available on request.',
    performedBy: 'Performed by trained semi-permanent makeup practitioners using sterile disposable tools.',
    faqs: [
      {
        question: 'How long does semi-permanent brow work last?',
        answer:
          'Typically 12–18 months depending on skin type, sun exposure, and skincare routine.',
      },
    ],
  },
  'obesity-treatment': {
    seoTitle: 'Inch-Loss & Wellness Programs in Villivakkam, Chennai | Seira Wellness',
    seoDescription:
      'Structured inch-loss, body contouring, and metabolic lifestyle support in Villivakkam, Chennai.',
    whoFor: [
      'Adults looking for structured inch-loss and stubborn contour support alongside nutrition habits.',
      'Clients preferring steady, sustainable body-composition management without crash dieting.',
    ],
    steps: [
      'Body-composition baseline and lifestyle/dietary review.',
      'Targeted non-invasive contouring sessions paired with practical meal guidance.',
      'Weekly progress tracking and habit adjustments.',
    ],
    sessions: 'Typically 6–12 structured sessions over 6–10 weeks.',
    recovery: 'No downtime; non-invasive sessions allow immediate return to daily activity.',
    risks:
      'Mild temporary warmth or skin redness after contouring sessions; results vary with adherence to nutrition and activity.',
    performedBy: 'Guided by Seira Wellness body-contouring and wellness practitioners.',
    faqs: [
      {
        question: 'Are crash diets required?',
        answer:
          'No. We focus on sustainable, home-friendly nutrition habits combined with targeted contouring.',
      },
    ],
  },
  acupuncture: {
    seoTitle: 'Acupuncture Clinic in Villivakkam, Chennai | Ms. Nivedha Priyadharshini',
    seoDescription:
      'Classical 14-meridian acupuncture for pain, stress, sleep, and hormonal balance by Ms. Nivedha Priyadharshini, MD (Acu) in Villivakkam, Chennai.',
    whoFor: [
      'Individuals experiencing chronic neck, back, knee, or migraine pain.',
      'Clients seeking natural support for sleep quality, stress, digestion, or hormonal balance.',
    ],
    steps: [
      'Radial pulse and tongue diagnostic assessment.',
      'Selection of targeted meridian acupoints.',
      'Placement of fine sterile single-use needles for 20–30 minutes in a quiet room.',
      'Post-session lifestyle and acupressure guidance.',
    ],
    sessions: 'Typically 6–10 sessions, 1–2 times per week depending on condition chronicity.',
    recovery: 'Zero downtime; most clients feel calm and relaxed immediately afterward.',
    risks: 'Occasional minor bruising or mild soreness at a needle point that resolves quickly.',
    performedBy: 'Ms. Nivedha Priyadharshini — Co-Founder, MD (Acu), 8+ years of clinical experience.',
    faqs: [
      {
        question: 'Do acupuncture needles hurt?',
        answer:
          'Hair-thin sterile single-use needles are used; most clients feel only a brief, mild sensation or deep relaxation.',
      },
    ],
  },
  counselling: {
    seoTitle: 'Counselling & Psychotherapy in Villivakkam, Chennai | Seira Wellness',
    seoDescription:
      'Confidential 1-on-1 counselling and psychotherapy with Ms. Nivedha Priyadharshini in Villivakkam, Chennai.',
    whoFor: [
      'Adults navigating anxiety, stress, burnout, relationship challenges, or life transitions.',
      'Clients seeking a confidential, non-judgmental space to build emotional resilience.',
    ],
    steps: [
      'Confidential intake discussion covering current stressors and goals.',
      'Evidence-informed psychotherapy sessions tailored to your pace.',
      'Practical coping tools and scheduled follow-ups.',
    ],
    sessions: 'Weekly or bi-weekly 45–60 minute sessions, reviewed collaboratively.',
    recovery: 'No physical downtime; emotional reflection between sessions is supported.',
    risks: 'Exploring difficult feelings can temporarily feel heavy; sessions are paced safely.',
    performedBy:
      'Ms. Nivedha Priyadharshini — Co-Founder, PG Diploma in Counselling & Psychotherapy.',
    faqs: [
      {
        question: 'Are counselling sessions strictly confidential?',
        answer:
          'Yes. Every session is conducted privately and held in strict professional confidence.',
      },
    ],
  },
  physiotherapy: {
    seoTitle: 'Physiotherapy & Mobility Rehab in Villivakkam, Chennai | Seira Wellness',
    seoDescription:
      'Musculoskeletal rehabilitation, posture correction, and joint pain recovery in Villivakkam, Chennai.',
    whoFor: [
      'Individuals recovering from back, neck, shoulder, or knee stiffness and sports strain.',
      'Desk professionals seeking posture correction and ergonomic mobility plans.',
    ],
    steps: [
      'Posture, joint range-of-motion, and muscle-strength assessment.',
      'Hands-on manual therapy and targeted mobility work.',
      'Guided home exercise routine to prevent recurrence.',
    ],
    sessions: 'Typically 5–10 sessions depending on injury or stiffness severity.',
    recovery: 'Mild post-exercise muscle fatigue is normal and settles within 24 hours.',
    risks: 'Temporary soreness when mobilizing stiff joints; intensity is adjusted to comfort.',
    performedBy: 'Qualified physiotherapy practitioners at Seira Wellness, Villivakkam.',
    faqs: [
      {
        question: 'Do I need an X-ray before starting physiotherapy?',
        answer:
          'Not always. Bring any existing reports if you have them; we will advise if imaging is needed.',
      },
    ],
  },
  'general-physician': {
    seoTitle: 'General Physical Check-Up & Physician Care in Villivakkam, Chennai | Seira Wellness',
    seoDescription:
      'General physical testing, vitals checks, and preventive health evaluations coordinated at Seira Wellness in Villivakkam, Chennai.',
    whoFor: [
      'Adults looking for routine general physical check-ups, vitals monitoring, or preventive health evaluations.',
      'Clients wanting baseline screening for blood pressure, thyroid, blood sugar, or nutritional deficiencies.',
    ],
    steps: [
      'Vital signs check and thorough medical history review.',
      'General physical examination and lab test guidance if needed.',
      'Clear wellness recommendations and follow-up plan.',
    ],
    sessions: 'Single consultation or general physical check-up with follow-up reviews as needed.',
    recovery: 'Immediate return to normal routine.',
    risks: 'Standard clinical check-up and screening; any medication or test guidance is explained clearly.',
    performedBy:
      'Coordinated at Seira Wellness with our visiting General Physician for general physical testing, vitals checks, and preventive health evaluations (separate from Ms. Nivedha Priyadharshini’s acupuncture and counselling practice).',
    faqs: [
      {
        question: 'Can I book a general health check before starting hair or skin care?',
        answer:
          'Yes. Checking ferritin, vitamin D, thyroid, or blood sugar often helps uncover underlying triggers for hair fall or skin issues.',
      },
    ],
  },
  reflexology: {
    seoTitle: 'Reflexology & Meridian Therapy in Villivakkam, Chennai | Seira Wellness',
    seoDescription:
      'Restorative foot and meridian pressure-point reflexology in Villivakkam, Chennai.',
    whoFor: [
      'Individuals experiencing foot fatigue, tension, or poor circulation.',
      'Clients seeking complementary relaxation alongside physiotherapy or acupuncture.',
    ],
    steps: [
      'Brief comfort and pressure-sensitivity check.',
      'Targeted thumb and finger pressure along foot and lower-leg meridian zones.',
      'Relaxation cool-down and hydration guidance.',
    ],
    sessions: 'Single 45-minute sessions or weekly relaxation plans.',
    recovery: 'Zero downtime; leaves most clients feeling lighter and rested.',
    risks: 'Mild tenderness over tight pressure points during the session, adjusted to comfort.',
    performedBy: 'Trained holistic & reflexology practitioners at Seira Wellness.',
    faqs: [
      {
        question: 'Is reflexology painful?',
        answer:
          'Pressure is always calibrated to your comfort—firm enough to release tension without causing discomfort.',
      },
    ],
  },
};
