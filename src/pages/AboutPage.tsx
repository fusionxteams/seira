import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';
import { CardDeck } from '@/components/card-deck';
import { ImageViewer } from '@/components/image-viewer';
import { LiquidTabs } from '@/components/liquid-tabs';
import { NumberRoll } from '@/components/number-roll';
import { ProofReveal } from '@/components/ProofReveal';
import {
  ABOUT_CONTENT,
  CLINIC_INFO,
  CO_FOUNDERS,
  PROOF_CASES,
  WHY_CHOOSE_ITEMS,
  type RevealMode,
} from '../data/siteData';
import { resolveSeiraAsset as resolveAsset } from '../data/wpBridge';

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.16, 1, 0.3, 1] as const;

const FILMSTRIP_IMAGES = [
  { src: resolveAsset('/images/proof/16x10/clinic-interior-after.jpg'), alt: 'Seira Wellness reception' },
  { src: resolveAsset('/images/proof/16x10/07-qswitch-laser-resurfacing-after.jpg'), alt: 'Q-Switch laser skin suite' },
  { src: resolveAsset('/images/proof/16x10/02-semi-permanent-brow-artistry-after.jpg'), alt: 'Precision brow architecture' },
  { src: resolveAsset('/images/proof/16x10/05-pigmentation-laser-clearance-after.jpg'), alt: 'Laser pigmentation clearance' },
  { src: resolveAsset('/images/proof/16x10/08-body-contouring-80kg-to-63kg-after.jpg'), alt: 'Body contouring results' },
  { src: resolveAsset('/images/proof/16x10/03-lip-contour-rejuvenation-after.jpg'), alt: 'Lip contour rejuvenation' },
];

interface StandardMedia {
  afterImage: string;
  beforeImage?: string;
  revealMode?: RevealMode;
  beforeLabel?: string;
  afterLabel?: string;
  aspectRatio?: number;
}

const STANDARDS_MEDIA: StandardMedia[] = [
  { afterImage: '/images/proof/4x3/clinic-interior-after.jpg', aspectRatio: 4 / 3 },
  {
    afterImage: PROOF_CASES.hair01.afterImage,
    beforeImage: PROOF_CASES.hair01.beforeImage,
    revealMode: PROOF_CASES.hair01.revealMode,
    beforeLabel: PROOF_CASES.hair01.beforeLabel,
    afterLabel: PROOF_CASES.hair01.afterLabel,
    aspectRatio: PROOF_CASES.hair01.aspectRatio,
  },
  {
    afterImage: PROOF_CASES.skin01.afterImage,
    beforeImage: PROOF_CASES.skin01.beforeImage,
    revealMode: PROOF_CASES.skin01.revealMode,
    beforeLabel: PROOF_CASES.skin01.beforeLabel,
    afterLabel: PROOF_CASES.skin01.afterLabel,
    aspectRatio: PROOF_CASES.skin01.aspectRatio,
  },
  {
    afterImage: PROOF_CASES.skin05.afterImage,
    beforeImage: PROOF_CASES.skin05.beforeImage,
    revealMode: PROOF_CASES.skin05.revealMode,
    beforeLabel: PROOF_CASES.skin05.beforeLabel,
    afterLabel: PROOF_CASES.skin05.afterLabel,
    aspectRatio: PROOF_CASES.skin05.aspectRatio,
  },
  {
    afterImage: PROOF_CASES.skin08.afterImage,
    beforeImage: PROOF_CASES.skin08.beforeImage,
    revealMode: PROOF_CASES.skin08.revealMode,
    beforeLabel: PROOF_CASES.skin08.beforeLabel,
    afterLabel: PROOF_CASES.skin08.afterLabel,
    aspectRatio: PROOF_CASES.skin08.aspectRatio,
  },
  {
    afterImage: PROOF_CASES.skin04.afterImage,
    beforeImage: PROOF_CASES.skin04.beforeImage,
    revealMode: PROOF_CASES.skin04.revealMode,
    beforeLabel: PROOF_CASES.skin04.beforeLabel,
    afterLabel: PROOF_CASES.skin04.afterLabel,
    aspectRatio: PROOF_CASES.skin04.aspectRatio,
  },
];

export function AboutPage() {
  const [storyTab, setStoryTab] = useState<'story' | 'mission' | 'vision'>('story');
  const [activeStandardIdx, setActiveStandardIdx] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stripEl = stripRef.current;
    const viewportEl = viewportRef.current;
    const trackEl = trackRef.current;
    const container = rootRef.current;
    if (!stripEl || !viewportEl || !trackEl || !container) return;

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const getMaxScroll = () =>
      Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth);

    let mm: gsap.MatchMedia | null = null;
    const ctx = gsap.context(() => {
      mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        gsap.to(trackEl, {
          x: () => -getMaxScroll(),
          ease: 'none',
          scrollTrigger: {
            trigger: stripEl,
            start: 'top 80px',
            end: () => `+=${Math.max(1, getMaxScroll())}`,
            pin: true,
            scrub: 0.4,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      });
    }, container);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      mm?.revert();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="bg-[var(--color-bg)]">
      {/* 1. Pinned Horizontal Scroll Filmstrip (no scrollbar, unpins as soon as last image reaches right edge) */}
      <section
        ref={stripRef}
        className="relative flex min-h-[calc(100svh-4.75rem)] flex-col justify-evenly overflow-hidden bg-[var(--color-cream-soft)] pt-5 pb-8 md:min-h-[calc(100vh-5rem)] md:justify-center md:py-10"
      >
        <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
          <h1 className="text-[clamp(2.25rem,5.2vw,4.75rem)] leading-[1.05] tracking-[-0.025em] text-[var(--color-ink)]">
            About Seira Wellness
          </h1>
        </div>

        {/* Horizontal Filmstrip — free touch X + Y multidirectional scroll on mobile, pinned scroll on desktop */}
        <div
          ref={viewportRef}
          className="mt-4 overflow-x-auto touch-pan-x touch-pan-y overscroll-x-contain snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mt-8 md:overflow-hidden"
        >
          <ImageViewer>
            <div
              ref={trackRef}
              data-o="2"
              data-b="scan"
              data-label="Gallery Filmstrip"
              className="flex w-max gap-3 px-6 will-change-transform md:gap-5 md:px-12"
            >
              {FILMSTRIP_IMAGES.map((img) => (
                <div
                  key={img.src}
                  className="w-[74vw] shrink-0 snap-start overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white sm:w-80 md:w-[400px]"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="aspect-[16/10] w-full cursor-zoom-in object-cover transition-transform duration-500 hover:scale-[1.04]"
                  />
                </div>
              ))}
            </div>
          </ImageViewer>
        </div>
        <p className="mt-2 px-6 text-[11px] font-medium tracking-wider text-[var(--color-gold)] uppercase md:hidden">
          Swipe sideways &middot; Scroll down freely
        </p>

        {/* Subtitle & Details Below */}
        <div className="mx-auto mt-5 w-full max-w-7xl px-6 md:mt-8 md:px-12">
          <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-12">
            <h2 className="text-2xl text-[var(--color-ink)] md:col-span-7 md:text-3xl">
              {ABOUT_CONTENT.headline}
            </h2>
            <div className="flex flex-wrap items-center justify-between gap-4 md:col-span-5 md:justify-end">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-gold)] hover:text-[var(--color-espresso)]"
              >
                Explore Treatments
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-ink-muted)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--color-gold)]" strokeWidth={1.5} />
                Villivakkam · {CLINIC_INFO.hours}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Visual-Paired Philosophy & Story */}
      <section className="overflow-hidden border-y border-[var(--color-border)] bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="flex flex-col justify-between gap-6 pb-10 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-medium text-[var(--color-gold)]">
                Clinic Philosophy
              </span>
              <h2 className="mt-2 text-3xl text-[var(--color-ink)] md:text-4xl">
                Our Story, Mission &amp; Vision
              </h2>
            </div>

            <div>
              <LiquidTabs
                label="Clinic philosophy"
                value={storyTab}
                onValueChange={(v) => setStoryTab(v as 'story' | 'mission' | 'vision')}
                tabs={[
                  { value: 'story', label: 'Who We Are' },
                  { value: 'mission', label: 'Our Mission' },
                  { value: 'vision', label: 'Our Vision' },
                ]}
              />
            </div>
          </div>

          <div
            data-b="reveal"
            data-label="Philosophy Panel"
            className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-[var(--color-border)] bg-[var(--color-cream-soft)] p-6 md:grid-cols-12 md:p-8"
          >
            <div className="relative mx-auto w-full max-w-[460px] overflow-hidden rounded-2xl md:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={storyTab}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#181512]"
                >
                  {storyTab === 'story' ? (
                    <ProofReveal
                      afterSrc="/images/proof/4x3/clinic-interior-after.jpg"
                      alt="Seira Wellness Clinic interior"
                      aspectRatio={4 / 3}
                      compact
                    />
                  ) : storyTab === 'mission' ? (
                    <ProofReveal
                      beforeSrc={PROOF_CASES.skin05.beforeImage}
                      afterSrc={PROOF_CASES.skin05.afterImage}
                      alt="Skin clarity care case"
                      mode={PROOF_CASES.skin05.revealMode}
                      beforeLabel={PROOF_CASES.skin05.beforeLabel}
                      afterLabel={PROOF_CASES.skin05.afterLabel}
                      aspectRatio={PROOF_CASES.skin05.aspectRatio}
                      interactive
                      autoPlay
                      compact
                    />
                  ) : (
                    <ProofReveal
                      beforeSrc={PROOF_CASES.skin08.beforeImage}
                      afterSrc={PROOF_CASES.skin08.afterImage}
                      alt="Body contouring care case"
                      mode={PROOF_CASES.skin08.revealMode}
                      beforeLabel={PROOF_CASES.skin08.beforeLabel}
                      afterLabel={PROOF_CASES.skin08.afterLabel}
                      aspectRatio={PROOF_CASES.skin08.aspectRatio}
                      interactive
                      autoPlay
                      compact
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="md:col-span-7 md:pl-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={storyTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <span className="text-xs font-medium text-[var(--color-gold)]">
                    {storyTab === 'story'
                      ? '01 · Who We Are'
                      : storyTab === 'mission'
                        ? '02 · Purpose'
                        : '03 · Direction'}
                  </span>
                  <h3 className="mt-2 text-3xl text-[var(--color-ink)]">
                    {storyTab === 'story'
                      ? ABOUT_CONTENT.storyTitle
                      : storyTab === 'mission'
                        ? ABOUT_CONTENT.missionTitle
                        : ABOUT_CONTENT.visionTitle}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)] md:text-lg">
                    {storyTab === 'story'
                      ? ABOUT_CONTENT.intro
                      : storyTab === 'mission'
                        ? ABOUT_CONTENT.mission
                        : ABOUT_CONTENT.vision}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-[var(--color-border)] bg-[var(--color-cream-soft)] p-6 md:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-border)] pb-5 md:flex-row md:items-end">
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-gold)]">
                  Clinic Leadership &amp; Holistic Care
                </span>
                <h3 className="mt-1.5 text-2xl text-[var(--color-ink)]">
                  Co-Founded by Mr. Kowser &amp; Ms. Nivedha Priyadharshini
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'acupuncture', label: 'Acupuncture' },
                  { id: 'counselling', label: 'Counselling' },
                  { id: 'physiotherapy', label: 'Physiotherapy' },
                  { id: 'general-physician', label: 'General Physician' },
                  { id: 'reflexology', label: 'Reflexology' },
                ].map((discipline) => (
                  <Link
                    key={discipline.id}
                    to={`/services#${discipline.id}`}
                    className="rounded-full border border-[var(--color-border)] bg-white px-3 py-1 text-xs font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
                  >
                    {discipline.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              {CO_FOUNDERS.map((founder, idx) => (
                <div
                  key={founder.name}
                  className="flex flex-col gap-4 rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:flex-row sm:items-start"
                >
                  {idx === 1 || founder.image ? (
                    <img
                      src={resolveAsset(founder.image || '/images/holistic/doctor_nivedha_portrait.jpg')}
                      alt={founder.name}
                      className="h-16 w-16 shrink-0 rounded-2xl border border-[var(--color-border)] object-cover object-top shadow-sm"
                    />
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[var(--color-gold)]/35 bg-[#181512] font-[var(--font-display)] text-xl text-[#E5C158] shadow-sm">
                      MK
                    </div>
                  )}
                  <div className="min-w-0">
                    <span className="text-[11px] font-medium uppercase tracking-wider text-[var(--color-gold)]">
                      {founder.role}
                    </span>
                    <h4 className="mt-0.5 text-xl text-[var(--color-ink)]">{founder.name}</h4>
                    <p className="mt-0.5 text-xs font-medium text-[var(--color-ink-muted)]">
                      {founder.credentials}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {founder.focus}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Choose Seira Wellness */}
      <section
        data-scene=""
        data-scene-sec="Standards"
        className="overflow-hidden bg-[var(--color-cream-soft)] py-16 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          {/* Mobile: Interactive @hairline/card-deck */}
          <div className="md:hidden">
            <span className="text-xs font-medium text-[var(--color-gold)]">
              06 Clinical Standards
            </span>
            <h2 className="mt-2 text-3xl text-[var(--color-ink)]">
              {ABOUT_CONTENT.whyTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {ABOUT_CONTENT.whySubtitle}
            </p>
            <p className="mt-4 mb-6 text-xs text-[var(--color-gold)]">
              Drag, flick, or use the arrows to explore each standard.
            </p>

            <div>
              <CardDeck
                label="Why choose Seira Wellness"
                height={435}
                items={WHY_CHOOSE_ITEMS.map((item, idx) => ({
                  id: item.number,
                  number: item.number,
                  title: item.title,
                  description: item.description,
                  media: STANDARDS_MEDIA[idx % STANDARDS_MEDIA.length],
                }))}
                getLabel={(item) => `${item.number} ${item.title}`}
                renderCard={(item) => (
                  <div className="flex h-full flex-col overflow-hidden bg-white">
                    <div
                      style={{ aspectRatio: String(item.media.aspectRatio ?? 4 / 3) }}
                      className="max-h-[240px] w-full shrink-0 overflow-hidden bg-[#181512]"
                    >
                      <ProofReveal
                        beforeSrc={item.media.beforeImage}
                        afterSrc={item.media.afterImage}
                        alt={item.title}
                        mode={item.media.revealMode ?? 'fade'}
                        beforeLabel={item.media.beforeLabel}
                        afterLabel={item.media.afterLabel}
                        aspectRatio={item.media.aspectRatio}
                        objectPosition="50% 6%"
                        interactive
                        autoPlay={false}
                        compact
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-xl text-[var(--color-ink)]">{item.title}</h3>
                          <span className="font-[var(--font-display)] text-base text-[var(--color-gold)]">
                            {item.number}
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-muted)] sm:text-sm">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              />
            </div>
          </div>

          {/* Desktop: Interactive 6-Blade Expanding Showcase */}
          <div className="hidden md:block">
            <div className="flex flex-col justify-between gap-4 pb-10 lg:flex-row lg:items-end">
              <div>
                <span className="text-xs font-medium text-[var(--color-gold)]">
                  06 Clinical Standards
                </span>
                <h2 className="mt-2 text-4xl text-[var(--color-ink)]">
                  {ABOUT_CONTENT.whyTitle}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {ABOUT_CONTENT.whySubtitle}
              </p>
            </div>

            <div className="flex min-h-[430px] w-full gap-3 lg:h-[430px]">
              {WHY_CHOOSE_ITEMS.map((item, idx) => {
                const active = idx === activeStandardIdx;
                const media = STANDARDS_MEDIA[idx % STANDARDS_MEDIA.length];
                return (
                  <div
                    key={item.number}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveStandardIdx(idx)}
                    onMouseEnter={() => setActiveStandardIdx(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveStandardIdx(idx);
                      }
                    }}
                    aria-expanded={active}
                    className={`group relative cursor-pointer overflow-hidden rounded-3xl border text-left transition-[flex-grow,border-color,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] ${
                      active
                        ? 'flex-[6.2] border-[var(--color-gold)] bg-[#FAF7F2] shadow-[0_20px_60px_rgba(24,21,18,0.08)]'
                        : 'flex-[0.52] border-[var(--color-border)] bg-[var(--color-cream)]/75 hover:border-[var(--color-gold)]/60 hover:bg-[var(--color-cream)]'
                    }`}
                  >
                    {!active && (
                      <div className="relative z-10 flex h-full flex-col items-center justify-between py-6">
                        <span className="font-[var(--font-display)] text-lg text-[var(--color-gold)]">
                          {item.number}
                        </span>
                        <span
                          className="font-[var(--font-display)] text-sm whitespace-nowrap text-[var(--color-ink)]"
                          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                        >
                          {item.title}
                        </span>
                      </div>
                    )}

                    {active && (
                      <div className="relative z-10 flex h-full flex-col justify-between gap-4 p-5 lg:flex-row lg:items-center">
                        <div
                          style={{ aspectRatio: String(media.aspectRatio ?? 1) }}
                          className="mx-auto w-full max-w-[340px] shrink-0 overflow-hidden rounded-2xl border border-[#B8862D]/25 bg-[#181512] lg:mx-0 lg:w-[380px] lg:max-w-none"
                        >
                          <ProofReveal
                            key={`std-${item.number}`}
                            beforeSrc={media.beforeImage}
                            afterSrc={media.afterImage}
                            alt={item.title}
                            mode={media.revealMode ?? 'fade'}
                            beforeLabel={media.beforeLabel}
                            afterLabel={media.afterLabel}
                            aspectRatio={media.aspectRatio}
                            objectPosition="50% 6%"
                            interactive
                            autoPlay
                            compact
                          />
                        </div>
                        <div className="flex shrink-0 flex-col justify-center rounded-2xl border border-[var(--color-border)] bg-white/95 p-5 lg:flex-1 lg:p-6">
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="text-xl leading-snug text-[var(--color-ink)] xl:text-2xl">{item.title}</h3>
                            <span className="shrink-0 whitespace-nowrap font-[var(--font-display)] text-lg text-[var(--color-gold)]">
                              {item.number} / 06
                            </span>
                          </div>
                          <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Warm Ivory Track Record Strip */}
      <section className="overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-cream)] py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 md:grid-cols-4 md:px-12">
          <div>
            <NumberRoll
              value={20}
              from={0}
              suffix="+"
              className="font-[var(--font-display)] text-3xl text-[var(--color-gold)] md:text-4xl"
            />
            <p className="mt-2 text-sm text-[var(--color-ink-muted)]">Years of Experience</p>
          </div>
          <div className="border-l border-[var(--color-border)] pl-6">
            <NumberRoll
              value={5}
              from={0}
              suffix="K+"
              className="font-[var(--font-display)] text-3xl text-[var(--color-gold)] md:text-4xl"
            />
            <p className="mt-2 text-sm text-[var(--color-ink-muted)]">Patients Treated</p>
          </div>
          <div className="md:border-l md:border-[var(--color-border)] md:pl-6">
            <NumberRoll
              value={15}
              from={0}
              suffix="+"
              className="font-[var(--font-display)] text-3xl text-[var(--color-gold)] md:text-4xl"
            />
            <p className="mt-2 text-sm text-[var(--color-ink-muted)]">Advanced Treatments</p>
          </div>
          <div className="border-l border-[var(--color-border)] pl-6">
            <NumberRoll
              value={96}
              from={0}
              suffix="%"
              className="font-[var(--font-display)] text-3xl text-[var(--color-gold)] md:text-4xl"
            />
            <p className="mt-2 text-sm text-[var(--color-ink-muted)]">Patient Satisfaction</p>
          </div>
        </div>
      </section>
    </div>
  );
}
