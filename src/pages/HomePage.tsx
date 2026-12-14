import { useEffect, useState, type ComponentType } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  ShieldCheck,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { PendulumHero } from '@/components/PendulumHero';
import {
  AcupunctureIcon,
  AntiAgingIcon,
  CosmeticSurgeryIcon,
  CounsellingIcon,
  GeneralPhysicianIcon,
  HairTransplantIcon,
  LaserTreatmentIcon,
  ObesityContourIcon,
  PhysiotherapyIcon,
  ReflexologyIcon,
  SemiPermanentMakeupIcon,
  SkinTreatmentIcon,
  type TreatmentIconProps,
} from '@/components/TreatmentIcons';
import { ABOUT_CONTENT, SERVICES } from '../data/siteData';

interface HomePageProps {
  onOpenBooking: (treatment?: string) => void;
}

const PENDULUM_QUESTIONS = [
  { text: 'Worried about hairfall?', answer: 'Proven hair regrowth.', link: '#services-bento' },
  { text: 'Noticing fine lines?', answer: 'Youthful natural lift.', link: '#services-bento' },
  { text: 'Daily brow makeup?', answer: 'Effortless lasting beauty.', link: '#services-bento' },
  { text: 'Considering facial sculpting?', answer: 'Safe sculpted contours.', link: '#services-bento' },
  { text: 'Dull skin tone?', answer: 'Restored by doctors.', link: '#services-bento' },
  { text: 'Unwanted facial hair?', answer: 'Smooth laser precision.', link: '#services-bento' },
  { text: 'Struggling with weight?', answer: 'Guided medical wellness.', link: '#services-bento' },
];

/* ─── Bento Grid: Bespoke Clinical Symbols & Hover Details ─── */
const SERVICE_CARD_META: Record<
  string,
  { Icon: ComponentType<TreatmentIconProps>; tag: string }
> = {
  'skin-treatments': { Icon: SkinTreatmentIcon, tag: 'Clinical Dermatology' },
  'anti-aging-solutions': { Icon: AntiAgingIcon, tag: 'Collagen & Lift' },
  'hair-treatments': { Icon: HairTransplantIcon, tag: 'Hair Restoration · FUE' },
  'cosmetic-surgery': { Icon: CosmeticSurgeryIcon, tag: 'Sculpted Harmony' },
  'semi-permanent-makeup': { Icon: SemiPermanentMakeupIcon, tag: 'Microblading & Tint' },
  'laser-treatments': { Icon: LaserTreatmentIcon, tag: 'Precision Laser' },
  'obesity-treatment': { Icon: ObesityContourIcon, tag: 'Inch-Loss & Wellness' },
  acupuncture: { Icon: AcupunctureIcon, tag: 'Ms. Nivedha · MD (Acu)' },
  counselling: { Icon: CounsellingIcon, tag: 'Ms. Nivedha · Psychotherapy' },
  physiotherapy: { Icon: PhysiotherapyIcon, tag: 'Spine & Mobility Rehab' },
  'general-physician': { Icon: GeneralPhysicianIcon, tag: 'Primary Medical Care' },
  reflexology: { Icon: ReflexologyIcon, tag: 'Meridian Foot Therapy' },
};

function ServicesBentoGrid({ onOpenBooking }: { onOpenBooking: (t?: string) => void }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches,
  );

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches);
      setActiveId(null);
    };
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  const cards = SERVICES.map((s, i) => ({
    ...s,
    big: i === 0,
    wide: i === SERVICES.length - 1,
    meta: SERVICE_CARD_META[s.id] ?? { Icon: Sparkles, tag: 'Specialized Care' },
  }));

  return (
    <section id="services-bento" className="bg-[var(--color-bg)] py-8 md:py-12">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <div className="mb-5 flex items-end justify-between gap-3 md:mb-6">
          <div className="min-w-0">
            <span className="text-[11px] font-medium tracking-widest text-[var(--color-gold)] uppercase">
              Our Disciplines
            </span>
            <h2 className="mt-1 max-w-[14ch] text-[1.45rem] leading-[1.08] tracking-[-0.02em] text-[var(--color-ink)] sm:max-w-xl sm:text-2xl md:text-[2rem]">
              Aesthetic Care, Designed Around You
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-white px-3.5 py-1.5 text-xs font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-cream-soft)] sm:px-4"
          >
            All Services <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid auto-rows-[132px] grid-cols-2 gap-2.5 sm:auto-rows-[138px] md:auto-rows-[146px] md:grid-cols-4 md:gap-3 lg:auto-rows-[154px]">
          {cards.map((service, idx) => {
            const isActive = activeId === service.id;
            const { Icon, tag } = service.meta;
            const colSpan = service.big
              ? 'col-span-2 row-span-1 md:row-span-2'
              : service.wide
              ? 'col-span-2 md:col-span-2'
              : 'col-span-1';

            return (
              <motion.article
                key={service.id}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.45,
                  delay: reduceMotion ? 0 : idx * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => isDesktop && setActiveId(service.id)}
                onMouseLeave={() => isDesktop && setActiveId(null)}
                className={`group relative h-full w-full overflow-hidden rounded-xl border transition-colors duration-300 md:rounded-2xl ${colSpan} ${
                  service.big
                    ? 'border-[#C99018]/35 bg-[#181512] text-[#FAF7F2] hover:border-[#C99018]/75'
                    : isActive
                    ? 'border-[#181512] bg-white text-[var(--color-ink)]'
                    : 'border-[var(--color-border)] bg-white text-[var(--color-ink)] hover:border-[#181512]/55'
                }`}
              >
                {/* Resting Icon Surface (clicks open details on mobile or open booking on desktop) */}
                <button
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => {
                    if (isDesktop) {
                      onOpenBooking(service.title);
                    } else {
                      setActiveId(isActive ? null : service.id);
                    }
                  }}
                  className={`flex h-full w-full cursor-pointer flex-col justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] ${
                    service.big ? 'p-4 md:p-6' : 'p-3 md:p-4'
                  }`}
                >
                  {/* Subtle decorative watermark for architectural depth */}
                  <Icon
                    aria-hidden="true"
                    className={`pointer-events-none absolute -bottom-3 -right-3 grayscale ${
                      service.big
                        ? 'h-32 w-32 opacity-[0.07] md:h-44 md:w-44'
                        : 'h-20 w-20 opacity-[0.05] md:h-24 md:w-24'
                    }`}
                  />

                  <div className="relative z-10 flex items-start justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium tracking-wider uppercase ${
                        service.big
                          ? 'bg-white/10 text-[var(--color-gold-light)]'
                          : 'bg-[var(--color-cream-soft)] text-[var(--color-ink-muted)]'
                      }`}
                    >
                      <span>{service.number}</span>
                      {service.big && <span className="hidden sm:inline">· {tag}</span>}
                    </span>

                    <span
                      className={`flex shrink-0 items-center justify-center rounded-xl border ${
                        service.big
                          ? 'h-12 w-12 border-[#E5C158]/40 bg-[#FFFDF9] md:h-14 md:w-14 md:rounded-2xl'
                          : 'h-11 w-11 border-[#EAE0CE] bg-[#FFFDF9] md:h-12 md:w-12'
                      }`}
                    >
                      <Icon
                        className={service.big ? 'h-7 w-7 md:h-8 md:w-8' : 'h-6 w-6 md:h-7 md:w-7'}
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  <div className="relative z-10">
                    <h3
                      className={`font-medium leading-tight ${
                        service.big
                          ? 'text-base text-white md:text-2xl'
                          : 'text-[13px] text-[var(--color-ink)] md:text-[15px]'
                      }`}
                    >
                      {service.title}
                    </h3>

                    {service.big ? (
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5 md:mt-2.5">
                        {service.focusAreas.map((area, areaIdx) => (
                          <span
                            key={area}
                            className={`rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] text-[#FAF7F2]/80 ${
                              areaIdx === 2 ? 'hidden sm:inline-block' : ''
                            }`}
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-1 truncate text-[11px] text-[var(--color-ink-muted)]">
                        {tag}
                      </p>
                    )}

                    {service.wide && (
                      <div className="mt-1.5 hidden flex-wrap gap-1.5 md:flex">
                        {service.focusAreas.slice(0, 2).map((area) => (
                          <span
                            key={area}
                            className="rounded-full border border-[var(--color-border)] bg-[var(--color-cream-soft)] px-2 py-0.5 text-[10px] text-[var(--color-ink-muted)]"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </button>

                {/* Hover / Tap Details Curtain (architectural upward wipe matching site aesthetic) */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={
                        reduceMotion
                          ? { opacity: 0 }
                          : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 1 }
                      }
                      animate={
                        reduceMotion
                          ? { opacity: 1 }
                          : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
                      }
                      exit={
                        reduceMotion
                          ? { opacity: 0 }
                          : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 1 }
                      }
                      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                      className={`absolute inset-0 z-20 flex flex-col justify-between bg-[#181512] text-[#FAF7F2] ${
                        service.big ? 'p-4 md:p-6' : 'p-3 md:p-3.5'
                      }`}
                    >
                      <motion.div
                        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.26, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                        className="min-h-0"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-1.5">
                            <Icon
                              className="h-3.5 w-3.5 shrink-0 text-[#E5C158]"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span className="truncate text-[11px] font-semibold tracking-wide text-[#E5C158] md:text-xs">
                              {service.title}
                            </span>
                          </div>
                          {!isDesktop && (
                            <button
                              type="button"
                              aria-label={`Close ${service.title} details`}
                              onClick={() => setActiveId(null)}
                              className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/75 hover:bg-white/20"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          )}
                        </div>

                        <p
                          className={`mt-1.5 text-[#FAF7F2]/85 ${
                            service.big
                              ? 'line-clamp-2 text-xs leading-relaxed md:mt-2.5 md:line-clamp-4 md:text-[13px]'
                              : service.wide
                              ? 'line-clamp-3 text-[10.5px] leading-[1.35] md:line-clamp-2 md:text-xs md:leading-relaxed'
                              : 'line-clamp-3 text-[10.5px] leading-[1.35] md:text-[11px] md:leading-[1.38]'
                          }`}
                        >
                          {service.big ? service.details : service.summary}
                        </p>

                        {(service.big || service.wide) && (
                          <div className="mt-2 hidden flex-wrap gap-1.5 md:flex">
                            {service.focusAreas.map((area) => (
                              <span
                                key={area}
                                className="rounded-full border border-[#C99018]/35 bg-[#C99018]/10 px-2.5 py-0.5 text-[10px] text-[#E5C158]"
                              >
                                {area}
                              </span>
                            ))}
                          </div>
                        )}
                      </motion.div>

                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenBooking(service.title)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--color-gold)] px-2.5 py-1 text-[10px] font-semibold text-[#181512] transition-colors hover:bg-[var(--color-gold-light)] md:px-3 md:py-1 md:text-[11px]"
                        >
                          Book <ArrowRight className="h-3 w-3" strokeWidth={1.75} />
                        </button>
                        <Link
                          to={`/services#${service.id}`}
                          className={`items-center gap-1 whitespace-nowrap text-[10px] font-medium text-white/75 underline-offset-4 hover:text-[#E5C158] hover:underline md:text-[11px] ${
                            service.big ? 'inline-flex' : 'hidden sm:inline-flex'
                          }`}
                        >
                          View Photos <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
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
        <div className="pointer-events-auto relative z-20 flex flex-col items-center gap-3 px-4 text-center">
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

      {/* 2. Kinetic Infinite Ticker Directly Below Pendulum */}
      <div className="overflow-hidden border-y border-[var(--color-espresso)]/25 bg-[var(--color-ink)] py-3 text-[var(--color-gold-light)]">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="flex w-max items-center gap-8 whitespace-nowrap text-sm"
        >
          {[...SERVICES, ...SERVICES].map((s, idx) => (
            <span key={`${s.id}-${idx}`} className="inline-flex items-center gap-8">
              <span className="font-[var(--font-display)] text-sm md:text-base">{s.title}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-gold)]" aria-hidden="true" />
            </span>
          ))}
        </motion.div>
      </div>

      {/* 2b. Visual Home Screen Clinic Banner Below Pendulum */}
      <section className="relative overflow-hidden bg-[var(--color-ink)] py-8 md:py-12">
        <img
          src={`${import.meta.env.BASE_URL}images/hero-clinic.png`}
          alt="Seira Wellness doctor consultation banner"
          className="absolute inset-0 h-full w-full object-cover object-[68%_24%] opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#141210]/95 via-[#141210]/80 to-[#141210]/35"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-4 md:px-10">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block text-[11px] font-semibold tracking-[0.2em] text-[var(--color-gold-light)] uppercase">
                Villivakkam · Chennai Clinical Sanctuary
              </span>
              <h2 className="mt-2 max-w-xl text-2xl leading-[1.08] tracking-[-0.02em] text-[var(--color-cream)] md:text-4xl">
                Enhance Your Natural Beauty With Aesthetic Care
              </h2>
              <p className="mt-2.5 max-w-lg text-xs leading-relaxed text-[var(--color-cream)]/80 md:text-sm">
                Personalized dermatology, hair restoration, and modern laser protocols led by dedicated doctors in a calm clinical setting.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--color-cream)] px-5 py-2.5 text-xs font-semibold text-[var(--color-espresso)] transition-colors hover:bg-[var(--color-gold-light)]"
                >
                  <Calendar className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  Book Consultation
                </button>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#141210]/55 px-4 py-2.5 text-xs font-medium text-[var(--color-cream)] backdrop-blur-md transition-colors hover:border-white hover:bg-[#141210]/80"
                >
                  View Protocols <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-3 rounded-2xl border border-white/20 bg-[var(--color-cream-soft)]/92 p-4 text-[var(--color-ink)] shadow-xl backdrop-blur-xl">
                {[
                  { stat: '20+', label: 'Years Experience' },
                  { stat: '5K+', label: 'Patients Treated' },
                  { stat: '15+', label: 'Clinical Protocols' },
                  { stat: '96%', label: 'Satisfaction' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="font-[var(--font-display)] text-xl text-[var(--color-espresso)] md:text-2xl">
                      {item.stat}
                    </div>
                    <div className="text-[11px] font-medium text-[var(--color-ink-muted)]">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Modern Bento-Grid Treatment Showcase */}
      <ServicesBentoGrid onOpenBooking={onOpenBooking} />

      {/* 4. Dark Glass Full-Width Horizontal Band */}
      <section className="relative overflow-hidden bg-[var(--color-ink)] py-12 md:py-16">
        <img
          src={`${import.meta.env.BASE_URL}images/clinic-interior.jpeg`}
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
