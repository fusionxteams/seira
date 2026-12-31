export interface SeiraWpData {
  themeUri: string;
  basePath: string;
  siteUrl: string;
  restUrl?: string;
  ajaxUrl?: string;
  nonce?: string;
  clinic?: {
    name?: string;
    tagline?: string;
    phone?: string;
    phoneHref?: string;
    whatsappNumber?: string;
    email?: string;
    hours?: string;
    address?: string;
    copyright?: string;
    heroBannerImage?: string;
  };
  stats?: Array<{ value: string; label: string }>;
  coFounders?: Array<{
    name: string;
    role: string;
    credentials: string;
    focus: string;
    image?: string;
  }>;
  about?: {
    eyebrow?: string;
    pageTitle?: string;
    headline?: string;
    intro?: string;
    storyTitle?: string;
    storyImage?: string;
    missionTitle?: string;
    mission?: string;
    visionTitle?: string;
    vision?: string;
    whyTitle?: string;
    whySubtitle?: string;
    whyChooseItems?: Array<{ number: string; title: string; description: string }>;
  };
  home?: {
    heroBadge?: string;
    heroSubtitle?: string;
    heroPrimaryCta?: string;
    heroSecondaryCta?: string;
    bentoEyebrow?: string;
    bentoTitle?: string;
    philosophyEyebrow?: string;
    philosophyTitle?: string;
    ctaEyebrow?: string;
    ctaTitle?: string;
    ctaBody?: string;
    ctaButton?: string;
    pendulumQuestions?: Array<{ text: string; answer: string; link: string }>;
  };
  servicesPage?: {
    eyebrow?: string;
    title?: string;
    bookCtaPrefix?: string;
  };
  services?: Array<{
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
    focusAreas: string[];
    proofGallery?: Array<{
      id: string;
      title: string;
      beforeImage?: string;
      afterImage: string;
      revealMode: 'fade' | 'slider';
      beforeLabel?: string;
      afterLabel?: string;
      aspectRatio?: number;
    }>;
  }>;
  galleryPage?: {
    eyebrow?: string;
    titleLine1?: string;
    titleLine2?: string;
  };
  gallery?: Array<{
    id: string;
    title: string;
    category: 'Clinic Space' | 'Hair Results' | 'Skin & Body';
    image: string;
    beforeImage?: string;
    revealMode?: 'fade' | 'slider';
    beforeLabel?: string;
    afterLabel?: string;
    aspectRatio?: number;
    caption: string;
  }>;
  blogsPage?: {
    eyebrow?: string;
    title?: string;
    subtitle?: string;
  };
  posts?: Array<{
    id: string;
    slug?: string;
    title: string;
    date: string;
    readTime: string;
    category: string;
    excerpt: string;
    image: string;
    beforeImage?: string;
    revealMode?: 'fade' | 'slider';
    beforeLabel?: string;
    afterLabel?: string;
    aspectRatio?: number;
    takeaways: string[];
    body: string[];
    permalink?: string;
  }>;
  contactPage?: {
    eyebrow?: string;
    title?: string;
    subtitle?: string;
    formTitle?: string;
    formSubtitle?: string;
  };
}

declare global {
  interface Window {
    __SEIRA_WP_DATA__?: SeiraWpData;
  }
}

export function getWpData(): SeiraWpData | undefined {
  if (typeof window === 'undefined') return undefined;
  return window.__SEIRA_WP_DATA__;
}

export function resolveSeiraAsset(path: string): string {
  if (!path) return '';
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }
  const wp = getWpData();
  if (wp?.themeUri) {
    const clean = path.replace(/^\//, '');
    if (clean.startsWith('images/')) {
      return `${wp.themeUri}/assets/${clean}`;
    }
    return `${wp.themeUri}/${clean}`;
  }
  const base = import.meta.env.BASE_URL || '/';
  return path.startsWith(base) ? path : `${base}${path.replace(/^\//, '')}`;
}
