import { useState } from 'react';
import {
  ArrowUpRight,
  CalendarCheck,
  Car,
  Check,
  ChevronDown,
  Clock,
  Compass,
  Copy,
  HelpCircle,
  Mail,
  MapPin,
  Phone,
  TrainFront,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Booking } from '@/components/booking';
import { bookClinicSlot, cancelClinicSlot, getClinicSlots } from '@/lib/clinicBooking';
import { CLINIC_INFO, CONTACT_PAGE_COPY, SERVICES } from '../data/siteData';
import { resolveSeiraAsset } from '../data/wpBridge';

const VISIT_FAQS = [
  {
    q: 'Do you accept walk-ins?',
    a: 'Walk-ins are welcome between 10:00 AM and 8:00 PM (Mon–Sat), though booking a slot ahead by phone or calendar ensures zero waiting time.',
  },
  {
    q: 'What is the consultation fee?',
    a: 'Initial assessment fees depend on whether you are booking an aesthetic, hair/skin, or holistic/general physician consultation—call or WhatsApp +91 84520 70757 for exact fee details before visiting.',
  },
  {
    q: 'How do I reschedule or cancel an appointment?',
    a: 'You can reschedule or cancel any time by calling or messaging +91 84520 70757 on WhatsApp, or by replying to your booking confirmation at least a few hours prior.',
  },
];

const DISCIPLINES = SERVICES.map((s) => ({
  number: s.number,
  value: s.title,
  label: s.title,
  summary: s.summary,
}));

export function ContactPage() {
  const [selectedTreatment, setSelectedTreatment] = useState<string>(DISCIPLINES[0].value);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const activeDiscipline =
    DISCIPLINES.find((d) => d.value === selectedTreatment) ?? DISCIPLINES[0];

  const handleCopy = (field: 'phone' | 'email', value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <div className="bg-[var(--color-bg)]">
      {/* 1. Warm Ivory Editorial Masthead */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-cream-soft)] py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-gold)]">
            <CalendarCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
            {CONTACT_PAGE_COPY.eyebrow}
          </span>
          <h1 className="mt-2 max-w-3xl text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.04] tracking-[-0.02em] text-[var(--color-ink)]">
            {CONTACT_PAGE_COPY.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--color-ink-muted)]">
            {CONTACT_PAGE_COPY.subtitle}
          </p>
        </div>
      </section>

      {/* 2. Left Service Sidebar + @hairline/booking Concierge Workspace */}
      <section className="mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-16">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Service Sidebar */}
          <aside
            aria-label="Consultation focus"
            className="rounded-[28px] border border-[var(--color-border)] bg-[var(--color-cream-soft)] p-4 lg:col-span-4"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[var(--color-border)] px-2 pb-3">
              <span className="text-xs font-medium text-[var(--color-gold)]">
                Treatment Focus
              </span>
              <span className="text-xs text-[var(--color-ink-muted)]">
                {DISCIPLINES.length} Services
              </span>
            </div>

            <div
              role="tablist"
              aria-orientation="vertical"
              aria-label="Select treatment focus"
              className="flex flex-col gap-1.5"
            >
              {DISCIPLINES.map((d) => {
                const active = selectedTreatment === d.value;
                return (
                  <button
                    key={d.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedTreatment(d.value)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-3.5 py-3 text-left transition-colors ${
                      active
                        ? 'bg-[#181512] text-[#FBF7EE]'
                        : 'text-[var(--color-ink)] hover:bg-white'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span
                        className={`text-xs font-medium tabular-nums ${
                          active ? 'text-[#D9A432]' : 'text-[var(--color-gold)]'
                        }`}
                      >
                        {d.number}
                      </span>
                      <span className="truncate text-sm font-medium">{d.label}</span>
                    </span>
                    <ArrowUpRight
                      className={`h-4 w-4 shrink-0 transition-opacity ${
                        active ? 'text-[#D9A432] opacity-100' : 'opacity-30'
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Booking Workspace */}
          <div className="lg:col-span-8">
            <Booking
              host={{
                name: 'Seira Wellness Desk',
                role: 'Villivakkam Clinic · Chennai',
                src: resolveSeiraAsset('/images/seira-gold-logo.png'),
              }}
              title={activeDiscipline.value}
              description={activeDiscipline.summary}
              duration={45}
              location={CLINIC_INFO.address}
              weekStartsOn={1}
              getSlots={getClinicSlots}
              onBook={(req) => bookClinicSlot(req, activeDiscipline.value)}
              onCancel={cancelClinicSlot}
            />
          </div>
        </div>
      </section>

      {/* 3. Architectural Clinic Coordinates Strip */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-cream-soft)] py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[var(--color-border)] px-6 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-12">
          <div className="flex flex-col justify-between py-6 md:py-0 md:pr-8">
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--color-gold)]">
              <Phone className="h-4 w-4" strokeWidth={1.5} />
              <span>Direct Phone</span>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <a
                href="tel:+918452070757"
                className="text-xl font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-gold)]"
              >
                {CLINIC_INFO.phone}
              </a>
              <button
                type="button"
                onClick={() => handleCopy('phone', CLINIC_INFO.phone)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-white px-3.5 py-1.5 text-xs font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-3.5 w-3.5 text-[var(--color-gold)]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copiedField === 'phone' ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between py-6 md:px-8 md:py-0">
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--color-gold)]">
              <Mail className="h-4 w-4" strokeWidth={1.5} />
              <span>Clinic Email</span>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="truncate text-lg font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-gold)]"
              >
                {CLINIC_INFO.email}
              </a>
              <button
                type="button"
                onClick={() => handleCopy('email', CLINIC_INFO.email)}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-white px-3.5 py-1.5 text-xs font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
              >
                {copiedField === 'email' ? (
                  <Check className="h-3.5 w-3.5 text-[var(--color-gold)]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copiedField === 'email' ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between py-6 md:py-0 md:pl-8">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-[var(--color-gold)]">
                <MapPin className="h-4 w-4" strokeWidth={1.5} />
                Villivakkam, Chennai
              </span>
              <span className="inline-flex items-center gap-1 text-[var(--color-ink-muted)]">
                <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                10AM – 8PM
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {CLINIC_INFO.address}
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Seira+Wellness+Clinic,+First+floor,+A1+97,+4th+St,+Sidco+Nagar,+Villivakkam,+Chennai,+Tamil+Nadu+600049"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--color-gold)] hover:underline"
            >
              Open in Google Maps
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* 3b. Villivakkam Landmarks, Parking, Public Transport & Interactive Visit FAQ */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-[28px] border border-[#E5C158]/25 bg-[#181512] p-7 text-[#FAF7F2] shadow-[0_24px_60px_rgba(24,21,18,0.12)] lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#E5C158]">
                <Compass className="h-3.5 w-3.5" strokeWidth={1.6} />
                Getting to Villivakkam
              </span>
              <h2 className="mt-2 font-[var(--font-display)] text-2xl text-white md:text-[1.75rem]">
                Landmarks, Parking &amp; Transit
              </h2>

              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-3.5 border-b border-white/10 pb-4">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E5C158]/30 bg-white/5 text-[#E5C158]">
                    <MapPin className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E5C158]">
                      Nearby Landmarks
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#FAF7F2]/80">
                      Sidco Nagar 4th Street, Villivakkam — close to Villivakkam Bus Terminus and Anna Nagar West / Padi arterial road.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-b border-white/10 pb-4">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E5C158]/30 bg-white/5 text-[#E5C158]">
                    <TrainFront className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E5C158]">
                      Public Transport
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#FAF7F2]/80">
                      ~5 minutes from Villivakkam Railway Station (Suburban Line) and frequent MTC bus routes along MTH Road &amp; Villivakkam High Road.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E5C158]/30 bg-white/5 text-[#E5C158]">
                    <Car className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E5C158]">
                      Parking
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#FAF7F2]/80">
                      Two-wheeler and car street parking available directly outside the clinic on 4th Street, Sidco Nagar.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#FAF7F2]/70">
              <span>Mon – Sat · 10:00 AM – 8:00 PM</span>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Seira+Wellness+Clinic,+First+floor,+A1+97,+4th+St,+Sidco+Nagar,+Villivakkam,+Chennai,+Tamil+Nadu+600049"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#E5C158] hover:underline"
              >
                Directions
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[28px] border border-[var(--color-border)] bg-[var(--color-cream-soft)] p-7 lg:col-span-7">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-gold)]">
                <HelpCircle className="h-3.5 w-3.5" strokeWidth={1.6} />
                Visit FAQ
              </span>
              <h2 className="mt-2 font-[var(--font-display)] text-2xl text-[var(--color-ink)] md:text-[1.75rem]">
                Common Appointment Questions
              </h2>

              <div className="mt-6 space-y-3">
                {VISIT_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.q}
                      className={`overflow-hidden rounded-2xl border transition-colors ${
                        isOpen
                          ? 'border-[var(--color-gold)]/55 bg-white shadow-[0_8px_24px_rgba(24,21,18,0.05)]'
                          : 'border-[var(--color-border)] bg-white/70 hover:bg-white'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-xs font-semibold text-[var(--color-gold)]">
                            0{idx + 1}
                          </span>
                          <span className="text-sm font-semibold text-[var(--color-ink)]">
                            {faq.q}
                          </span>
                        </span>
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 ${
                            isOpen
                              ? 'rotate-180 border-[var(--color-gold)] bg-[var(--color-gold)] text-[#181512]'
                              : 'border-[var(--color-border)] text-[var(--color-ink-muted)]'
                          }`}
                        >
                          <ChevronDown className="h-3.5 w-3.5" />
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="border-t border-[var(--color-border)]/60 px-5 py-3.5 pl-12 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="mt-6 text-xs text-[var(--color-ink-muted)]">
              Still have a question? Call or WhatsApp{' '}
              <a href={CLINIC_INFO.phoneHref} className="font-semibold text-[var(--color-gold)] hover:underline">
                {CLINIC_INFO.phone}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
