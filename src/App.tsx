import { lazy, Suspense, useEffect, useLayoutEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AppointmentModal } from './components/AppointmentModal';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { getWpData } from './data/wpBridge';
import { TREATMENT_DETAILS } from './data/treatmentDetails';

const loadAbout = () => import('./pages/AboutPage');
const loadHome = () => import('./pages/HomePage');
const loadBlogs = () => import('./pages/BlogsPage');
const loadContact = () => import('./pages/ContactPage');
const loadGallery = () => import('./pages/GalleryPage');
const loadServiceDetail = () => import('./pages/ServiceDetailPage');
const loadServices = () => import('./pages/ServicesPage');

const AboutPage = lazy(() => loadAbout().then((m) => ({ default: m.AboutPage })));
const HomePage = lazy(() => loadHome().then((m) => ({ default: m.HomePage })));
const BlogsPage = lazy(() => loadBlogs().then((m) => ({ default: m.BlogsPage })));
const ContactPage = lazy(() => loadContact().then((m) => ({ default: m.ContactPage })));
const GalleryPage = lazy(() => loadGallery().then((m) => ({ default: m.GalleryPage })));
const ServiceDetailPage = lazy(() =>
  loadServiceDetail().then((m) => ({ default: m.ServiceDetailPage })),
);
const ServicesPage = lazy(() => loadServices().then((m) => ({ default: m.ServicesPage })));

const STATIC_PAGE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Skin & Hair Clinic in Villivakkam, Chennai | Seira Wellness',
    description:
      'Skin, hair and aesthetic clinic in Villivakkam, Chennai. Hair fall assessment, FUE hair restoration, acne & pigmentation care, laser treatments, and holistic therapies.',
  },
  '/about': {
    title: 'About Seira Wellness | Skin & Hair Clinic in Villivakkam, Chennai',
    description:
      'Meet Mr. Kowser and Ms. Nivedha Priyadharshini at Seira Wellness in Villivakkam, Chennai—building on 20+ years of experience from KBC Clinic Mumbai (Est. 2005).',
  },
  '/services': {
    title: 'Treatments & Services | Seira Wellness Villivakkam, Chennai',
    description:
      'Explore 12 clinical and holistic treatments at Seira Wellness in Villivakkam, Chennai including hair restoration, acne care, pigmentation lasers, and anti-aging.',
  },
  '/gallery': {
    title: 'Clinic & Results Gallery | Seira Wellness Villivakkam, Chennai',
    description:
      'View clinical spaces, consultation rooms, laser equipment, and hair & skin care cases at Seira Wellness in Villivakkam, Chennai.',
  },
  '/blogs': {
    title: 'Wellness & Aesthetic Journal | Seira Wellness Chennai',
    description:
      'Evidence-informed articles on hair care, facial aesthetics, skin clarity, and holistic wellness from Seira Wellness in Villivakkam, Chennai.',
  },
  '/contact': {
    title: 'Contact & Appointments in Villivakkam | Seira Wellness',
    description:
      'Book an appointment at Seira Wellness, Sidco Nagar, Villivakkam, Chennai. View directions, parking, public transit, and walk-in FAQ.',
  },
};

function PageMetaSync() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Let WordPress / RankMath manage document title & meta description when running inside WP.
    if (getWpData()) return;

    let meta = STATIC_PAGE_META[pathname];
    if (!meta && pathname.startsWith('/services/')) {
      const slug = pathname.replace('/services/', '').replace(/\/$/, '');
      const detail = TREATMENT_DETAILS[slug];
      if (detail) {
        meta = { title: detail.seoTitle, description: detail.seoDescription };
      }
    }
    meta = meta ?? STATIC_PAGE_META['/'];

    document.title = meta.title;
    let descTag = document.querySelector('meta[name="description"]');
    if (!descTag) {
      descTag = document.createElement('meta');
      descTag.setAttribute('name', 'description');
      document.head.appendChild(descTag);
    }
    descTag.setAttribute('content', meta.description);
  }, [pathname]);

  return null;
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState('');

  const handleOpenBooking = (treatment = '') => {
    setSelectedTreatment(treatment);
    setBookingOpen(true);
  };

  // Prefetch all route chunks in the background right after initial paint so navigation is instant.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void Promise.allSettled([
        loadAbout(),
        loadServices(),
        loadGallery(),
        loadContact(),
        loadBlogs(),
        loadServiceDetail(),
        loadHome(),
      ]);
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)] text-[var(--color-ink)]">
      <Navbar onOpenBooking={handleOpenBooking} />
      <main className={pathname === '/' ? 'flex-1' : 'flex-1 pt-20'}>
        <Suspense fallback={<div className="min-h-screen bg-[var(--color-bg)]" />}>
          <Routes>
            <Route path="/" element={<HomePage onOpenBooking={handleOpenBooking} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/services/:slug" element={<ServiceDetailPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/blogs/:slug" element={<BlogsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage onOpenBooking={handleOpenBooking} />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <AppointmentModal
        isOpen={bookingOpen}
        initialTreatment={selectedTreatment}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}

export function App() {
  const basename = getWpData()?.basePath ?? import.meta.env.BASE_URL;
  return (
    <BrowserRouter basename={basename}>
      <PageMetaSync />
      <ScrollToTop />
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
