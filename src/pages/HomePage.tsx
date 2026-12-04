import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Calendar, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import { PendulumHero } from '@/components/PendulumHero';
import { ProofReveal } from '@/components/ProofReveal';
import { ABOUT_CONTENT, SERVICES } from '../data/siteData';

interface HomePageProps {
  onOpenBooking: (treatment?: string) => void;
}

const PENDULUM_QUESTIONS = [
  { text: 'Dull skin tone?', answer: 'Restored by doctors.', link: '#services-bento' },
  { text: 'Noticing fine lines?', answer: 'Youthful natural lift.', link: '#services-bento' },
  { text: 'Worried about hairfall?', answer: 'Proven hair regrowth.', link: '#services-bento' },
  { text: 'Considering body shaping?', answer: 'Safe sculpted contours.', link: '#services-bento' },
  { text: 'Daily brow makeup?', answer: 'Effortless lasting beauty.', link: '#services-bento' },
  { text: 'Unwanted facial hair?', answer: 'Smooth laser precision.', link: '#services-bento' },
  { text: 'Struggling with weight?', answer: 'Guided medical wellness.', link: '#services-bento' },
];

/* ─── Bento Grid: Modern Services Showcase (GitHub version) ─── */
function ServicesBentoGrid({ onOpenBooking }: { onOpenBooking: (t?: string) => void }) {
  const [hovered, setHovered] = useState<string | null>(null);

  const cards = SERVICES.map((s, i) => ({
    ...s,
    big: i === 0,
    wide: i === 5 || i === 6,
  }));

  return (
    <section id="services-bento" className="bg-[var(--color-bg)] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-12">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-medium tracking-widest text-[var(--color-gold)] uppercase">
              Our Disciplines
            </span>
            <h2 className="mt-2 max-w-xl text-3xl leading-[1.08] tracking-[-0.02em] text-[var(--color-ink)] md:text-[2.75rem]">
              Aesthetic Care,<br className="hidden md:block" /> Designed Around You
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 self-start rounded-full border border-[var(--color-border)] bg-white px-5 py-2.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-cream-soft)] md:self-auto"
          >
            All Services <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:auto-rows-[300px] sm:grid-cols-2 md:auto-rows-[320px] md:grid-cols-4">
          {cards.map((service) => {
            const isHovered = hovered === service.id;
            const colSpan = service.big
              ? 'sm:col-span-2 sm:row-span-2'
              : service.wide
              ? 'sm:col-span-2'
              : 'col-span-1';

            if (service.wide) {
              return (
                <motion.button
                  key={service.id}
                  type="button"
                  onClick={() => onOpenBooking(service.title)}
                  onHoverStart={() => setHovered(service.id)}
                  onHoverEnd={() => setHovered(null)}
                  className={`group relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[#181512] text-left shadow-sm transition-shadow hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] sm:aspect-auto sm:h-full md:rounded-3xl ${colSpan}`}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div
                    className="h-full w-full"
                    animate={{ scale: isHovered ? 1.04 : 1 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ProofReveal
                      afterSrc={service.wideImage ?? service.image}
                      alt={service.title}
                      aspectRatio={16 / 9}
                      objectPosition="50% 8%"
                      compact
                    />
                  </motion.div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181512]/90 via-[#181512]/25 to-transparent" />
                  <span className="absolute left-3 top-3 z-20 rounded-full bg-[#181512]/80 px-2.5 py-0.5 text-[11px] font-medium tracking-wider text-white backdrop-blur-sm md:left-4 md:top-4">
                    {service.number}
                  </span>
                  <motion.span
                    className="absolute right-3 top-3 z-20 rounded-full bg-[var(--color-gold)] px-3 py-1 text-[11px] font-semibold text-[#181512] shadow md:right-4 md:top-4"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    Book →
                  </motion.span>
                  <div className="absolute bottom-0 left-0 right-0 z-10 p-4 md:p-5">
                    <h3 className="text-base font-medium leading-tight text-white md:text-lg">
                      {service.title}
                    </h3>
                    <p className="mt-1 line-clamp-1 max-w-lg text-xs text-white/75">
                      {service.summary}
                    </p>
                  </div>
                </motion.button>
              );
            }

            return (
              <motion.button
                key={service.id}
                type="button"
                onClick={() => onOpenBooking(service.title)}
                onHoverStart={() => setHovered(service.id)}
                onHoverEnd={() => setHovered(null)}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[#181512] text-left shadow-sm transition-shadow hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] md:rounded-3xl ${colSpan}`}
                whileTap={{ scale: 0.98 }}
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#181512] sm:aspect-auto sm:flex-1">
                  <motion.div
                    className="h-full w-full"
                    animate={{ scale: isHovered ? 1.04 : 1 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ProofReveal
                      afterSrc={service.image}
                      alt={service.title}
                      aspectRatio={1}
                      compact
                    />
                  </motion.div>
                  <span className="absolute left-3 top-3 z-20 rounded-full bg-[#181512]/80 px-2.5 py-0.5 text-[11px] font-medium tracking-wider text-white backdrop-blur-sm md:left-4 md:top-4">
                    {service.number}
                  </span>
                  <motion.span
                    className="absolute right-3 top-3 z-20 rounded-full bg-[var(--color-gold)] px-3 py-1 text-[11px] font-semibold text-[#181512] shadow md:right-4 md:top-4"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    Book →
                  </motion.span>
                </div>

                <div className="border-t border-[#D4A64A]/25 bg-[#181512] px-4 py-3 md:px-5 md:py-3.5">
                  <h3
                    className={`font-medium leading-tight text-white ${
                      service.big ? 'text-lg md:text-xl' : 'text-sm md:text-base'
                    }`}
                  >
                    {service.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-1 text-xs text-white/70">
                    {service.summary}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function HomePage({ onOpenBooking }: HomePageProps) {
  return (
    <div>
      {/* 1. 3D Gold-Bezel Pendulum Hero */}
      <PendulumHero
        questions={PENDULUM_QUESTIONS}
        answer="Restored by doctors."
        answerLink="#services-bento"
        logo={`${import.meta.env.BASE_URL}images/seira-gold-logo.png`}
        speed={0.55}
        wipe={false}
        colors={{
          bg: '#FFFDF8',
          ink: '#C99018',
          paper: '#111111',
          tile: '#141210',
          bg2: '#F5EFE6',
        }}
      >
        <div className="pointer-events-auto absolute inset-x-0 bottom-7 z-20 flex flex-col items-center gap-3 px-4 text-center">
          <p className="text-[10px] font-medium tracking-[0.22em] text-[#181512]/60 uppercase">
            Doctor-Guided · 5,000+ Patients · Villivakkam, Chennai
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#181512] px-6 py-3 text-xs font-medium text-[#FAF7F2] shadow-lg transition hover:bg-[#C99018] hover:text-[#181512]"
            >
              <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              Book An Appointment
            </button>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 border-b border-[#181512]/40 pb-1 text-xs font-medium text-[#181512] transition hover:border-[#C99018] hover:text-[#C99018]"
            >
              Explore Treatments <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </PendulumHero>

      {/* 2. Kinetic Infinite Ticker (GitHub version) */}
      <div className="overflow-hidden border-y border-[var(--color-espresso)]/20 bg-[var(--color-ink)] py-4 text-[var(--color-gold-light)]">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="flex w-max items-center gap-8 whitespace-nowrap text-sm"
        >
          {[...SERVICES, ...SERVICES].map((s, idx) => (
            <span key={`${s.id}-${idx}`} className="inline-flex items-center gap-8">
              <span className="font-[var(--font-display)] text-base">{s.title}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-gold)]" aria-hidden="true" />
            </span>
          ))}
        </motion.div>
      </div>

      {/* 3. Modern Bento-Grid Treatment Showcase (GitHub version) */}
      <ServicesBentoGrid onOpenBooking={onOpenBooking} />

      {/* 4. Dark Glass Full-Width Horizontal Band (GitHub version) */}
      <section className="relative overflow-hidden bg-[var(--color-ink)] py-14 md:py-20">
        <img
          src="/images/clinic-interior.jpeg"
          alt="Seira Wellness clinic reception"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
          <div className="rounded-3xl border border-white/15 bg-[var(--color-ink)]/75 shadow-[0_24px_80px_rgba(0,0,0,0.4)] backdrop-blur-2xl">
            <div className="flex flex-col divide-y divide-white/10 md:flex-row md:divide-x md:divide-y-0">
              <div className="flex flex-col justify-center gap-3 px-8 py-10 md:w-[260px] md:shrink-0 md:py-12">
                <h2 className="text-xl font-medium leading-snug text-[var(--color-cream)] md:text-2xl">
                  {ABOUT_CONTENT.headline}
                </h2>
                <p className="text-[11.5px] leading-relaxed text-[var(--color-cream)]/55">
                  Advanced aesthetics, personalised to you.
                </p>
              </div>

              {[
                { Icon: UserCheck, label: 'Patient-Centred', sub: 'We listen carefully before recommending any procedure.' },
                { Icon: Sparkles, label: 'Natural Results', sub: 'Balanced outcomes that enhance your natural beauty.' },
                { Icon: ShieldCheck, label: 'Ethical Practice', sub: 'Science-backed care with complete transparency.' },
              ].map(({ Icon, label, sub }) => (
                <div key={label} className="flex flex-1 flex-col justify-center gap-2.5 px-8 py-10 md:py-12">
                  <Icon className="h-4 w-4 text-[var(--color-gold-light)]" strokeWidth={1.5} />
                  <p className="text-sm font-medium text-[var(--color-cream)]">{label}</p>
                  <p className="text-xs leading-relaxed text-[var(--color-cream)]/55">{sub}</p>
                </div>
              ))}

              <div className="flex flex-col items-center justify-center px-8 py-10 md:w-[160px] md:shrink-0 md:py-12">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-cream)] px-5 py-3 text-sm font-medium text-[var(--color-espresso)] transition-colors hover:bg-[var(--color-gold-light)] whitespace-nowrap"
                >
                  Our Story <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
