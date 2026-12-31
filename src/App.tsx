import { lazy, Suspense, useLayoutEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AppointmentModal } from './components/AppointmentModal';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { getWpData } from './data/wpBridge';
import { AboutPage } from './pages/AboutPage';
import { HomePage } from './pages/HomePage';

const BlogsPage = lazy(() => import('./pages/BlogsPage').then((m) => ({ default: m.BlogsPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const GalleryPage = lazy(() => import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));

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

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)] text-[var(--color-ink)]">
      <Navbar onOpenBooking={handleOpenBooking} />
      <main className={pathname === '/' ? 'flex-1' : 'flex-1 pt-20'}>
        <Suspense fallback={<div className="min-h-screen bg-[var(--color-bg)]" />}>
          <Routes>
            <Route path="/" element={<HomePage onOpenBooking={handleOpenBooking} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage onOpenBooking={handleOpenBooking} />} />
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
      <ScrollToTop />
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
