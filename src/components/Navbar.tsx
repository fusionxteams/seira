import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Calendar, Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/siteData';
import { resolveSeiraAsset } from '../data/wpBridge';

interface NavbarProps {
  onOpenBooking: (treatment?: string) => void;
}

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/blogs', label: 'Blogs' },
  { to: '/contact', label: 'Contact' },
];

/**
 * 21st.dev Floating Glassmorphic Navbar with Morphing Pill Indicator (id: 45733)
 * Adapted to Seira Wellness router & palette.
 */
export function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const { pathname } = useLocation();
  const reduceMotion = useReducedMotion() ?? false;
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const navRef = useRef<HTMLElement | null>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  useEffect(() => {
    lastScrollY.current = Math.max(0, window.scrollY);
    const onScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      setScrolled(currentY > 8);

      const delta = currentY - lastScrollY.current;
      if (currentY <= 48) {
        setHidden(false);
        lastScrollY.current = currentY;
      } else if (delta > 6) {
        setHidden(true);
        lastScrollY.current = currentY;
      } else if (delta < -6) {
        setHidden(false);
        lastScrollY.current = currentY;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setHidden(false);
  }, [pathname]);

  const isHidden = hidden && !mobileOpen;

  const active =
    NAV_LINKS.find((item) =>
      item.to === '/' ? pathname === '/' : pathname.startsWith(item.to),
    )?.to ?? '/';
  const highlighted = hovered ?? active;

  useLayoutEffect(() => {
    const measure = () => {
      const el = linkRefs.current[highlighted];
      if (el) {
        setPill({ left: el.offsetLeft, width: el.offsetWidth });
      }
    };
    measure();

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (ro) {
      if (navRef.current) ro.observe(navRef.current);
      const activeEl = linkRefs.current[highlighted];
      if (activeEl) ro.observe(activeEl);
    }

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) measure();
    });

    window.addEventListener('resize', measure);
    return () => {
      cancelled = true;
      ro?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [highlighted, active]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4">
      <motion.div
        initial={false}
        animate={{ y: isHidden ? -110 : 0, opacity: isHidden ? 0 : 1 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
        }
        className={`relative w-full max-w-6xl ${isHidden ? 'pointer-events-none' : 'pointer-events-auto'}`}
      >
        <div
          className={`flex h-16 items-center justify-between gap-4 rounded-full border border-[var(--color-gold-light)]/35 bg-white/85 px-4 backdrop-blur-xl transition-shadow duration-300 md:px-6 ${
            scrolled
              ? 'shadow-[0_12px_40px_rgba(24,21,18,0.12)]'
              : 'shadow-[0_8px_28px_rgba(24,21,18,0.06)]'
          }`}
        >
          <Link
            to="/"
            className="flex shrink-0 items-center pl-2 transition-opacity duration-200 hover:opacity-80"
            aria-label={CLINIC_INFO.name}
          >
            <img
              src={resolveSeiraAsset('/images/seira-gold-logo.png')}
              alt="Seira Wellness Clinic"
              className="h-9 w-auto object-contain"
            />
          </Link>

          <nav ref={navRef} className="relative hidden items-center gap-1 md:flex" aria-label="Primary">
            {pill && (
              <span
                aria-hidden="true"
                style={{
                  transform: `translate3d(${pill.left}px, 0, 0)`,
                  width: `${pill.width}px`,
                }}
                className={`pointer-events-none absolute inset-y-0 left-0 rounded-full bg-[var(--color-espresso)] ${
                  reduceMotion
                    ? ''
                    : 'transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]'
                }`}
              />
            )}
            {NAV_LINKS.map((item) => {
              const isActive = item.to === active;
              const isHighlighted = item.to === highlighted;
              return (
                <Link
                  key={item.to}
                  ref={(el) => {
                    linkRefs.current[item.to] = el;
                  }}
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(item.to)}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={() => setHovered(item.to)}
                  onBlur={() => setHovered(null)}
                  className={`relative z-10 inline-flex items-center justify-center whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium leading-none transition-colors duration-200 ${
                    isHighlighted
                      ? 'text-[var(--color-cream)]'
                      : 'text-[var(--color-ink)] hover:text-[var(--color-espresso)]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[var(--color-gold-light)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center md:flex">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenBooking()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--color-gold)] px-5 py-2.5 text-sm font-medium text-[var(--color-cream)] transition-colors duration-200 hover:bg-[var(--color-espresso)]"
            >
              <Calendar className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span className="hidden lg:inline">Book Appointment</span>
              <span className="lg:hidden">Book</span>
            </motion.button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex cursor-pointer items-center justify-center rounded-full p-2 text-[var(--color-ink)] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 rounded-3xl border border-[var(--color-gold-light)]/40 bg-[var(--color-cream-soft)]/95 p-6 shadow-[0_16px_40px_rgba(34,34,34,0.12)] backdrop-blur-xl md:hidden"
            >
              <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-full px-4 py-2.5 text-base font-medium transition-colors ${
                      item.to === active
                        ? 'bg-[var(--color-espresso)] text-[var(--color-cream)]'
                        : 'text-[var(--color-ink)] hover:bg-[var(--color-cream)]'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenBooking();
                  }}
                  className="mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--color-gold)] px-5 py-3 text-sm font-medium text-[var(--color-cream)]"
                >
                  <Calendar className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  Book An Appointment
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
