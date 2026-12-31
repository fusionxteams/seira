import { useState } from 'react';
import { ArrowUpRight, CalendarCheck, Check, Clock, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { Booking } from '@/components/booking';
import { bookClinicSlot, cancelClinicSlot, getClinicSlots } from '@/lib/clinicBooking';
import { CLINIC_INFO, CONTACT_PAGE_COPY, SERVICES } from '../data/siteData';
import { resolveSeiraAsset } from '../data/wpBridge';

const DISCIPLINES = SERVICES.map((s) => ({
  number: s.number,
  value: s.title,
  label: s.title,
  summary: s.summary,
}));

export function ContactPage() {
  const [selectedTreatment, setSelectedTreatment] = useState<string>(DISCIPLINES[0].value);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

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
              href="https://maps.google.com/?q=A1+97,+4th+St,+Sidco+Nagar,+Villivakkam,+Chennai,+Tamil+Nadu+600049"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--color-gold)] hover:underline"
            >
              Open in Google Maps
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {/* 3b. Villivakkam Landmarks, Parking, Public Transport & Common Questions */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-[28px] border border-[var(--color-border)] bg-[var(--color-cream-soft)] p-6 lg:col-span-5">
            <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-gold)]">
              Getting to Villivakkam
            </span>
            <h2 className="mt-1.5 text-2xl text-[var(--color-ink)]">
              Landmarks, Parking &amp; Transit
            </h2>
            <dl className="mt-4 space-y-3 text-sm text-[var(--color-ink-muted)]">
              <div>
                <dt className="font-medium text-[var(--color-ink)]">Nearby Landmarks</dt>
                <dd className="mt-0.5">
                  Sidco Nagar 4th Street, Villivakkam — close to Villivakkam Bus Terminus and Anna Nagar West / Padi arterial road.
                </dd>
              </div>
              <div>
                <dt className="font-medium text-[var(--color-ink)]">Public Transport</dt>
                <dd className="mt-0.5">
                  ~5 minutes from Villivakkam Railway Station (Suburban Line) and frequent MTC bus routes along MTH Road &amp; Villivakkam High Road.
                </dd>
              </div>
              <div>
                <dt className="font-medium text-[var(--color-ink)]">Parking</dt>
                <dd className="mt-0.5">
                  Two-wheeler and car street parking available directly outside the clinic on 4th Street, Sidco Nagar.
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-[28px] border border-[var(--color-border)] bg-white p-6 lg:col-span-7">
            <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-gold)]">
              Visit FAQ
            </span>
            <h2 className="mt-1.5 text-2xl text-[var(--color-ink)]">
              Common Appointment Questions
            </h2>
            <div className="mt-4 divide-y divide-[var(--color-border)]">
              <div className="py-3.5 first:pt-0">
                <h3 className="text-sm font-semibold text-[var(--color-ink)]">
                  Do you accept walk-ins?
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  Walk-ins are welcome between 10:00 AM and 8:00 PM (Mon–Sat), though booking a slot ahead by phone or calendar ensures zero waiting time.
                </p>
              </div>
              <div className="py-3.5">
                <h3 className="text-sm font-semibold text-[var(--color-ink)]">
                  What is the consultation fee?
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  Initial assessment fees depend on whether you are booking an aesthetic, hair/skin, or holistic/general physician consultation—call or WhatsApp +91 84520 70757 for exact fee details before visiting.
                </p>
              </div>
              <div className="py-3.5 last:pb-0">
                <h3 className="text-sm font-semibold text-[var(--color-ink)]">
                  How do I reschedule or cancel an appointment?
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  You can reschedule or cancel any time by calling or messaging +91 84520 70757 on WhatsApp, or by replying to your booking confirmation at least a few hours prior.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
