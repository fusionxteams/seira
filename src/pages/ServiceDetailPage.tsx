import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  HelpCircle,
  ListChecks,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { ProofReveal } from '@/components/ProofReveal';
import { SERVICES } from '../data/siteData';
import { TREATMENT_DETAILS } from '../data/treatmentDetails';

interface ServiceDetailPageProps {
  onOpenBooking: (treatment?: string) => void;
}

export function ServiceDetailPage({ onOpenBooking }: ServiceDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();

  const service = useMemo(
    () => SERVICES.find((s) => s.id === slug) ?? SERVICES[0],
    [slug],
  );
  const detail = TREATMENT_DETAILS[service.id] ?? TREATMENT_DETAILS['hair-treatments'];
  const primaryProof = service.proofGallery?.[0];

  const related = useMemo(
    () => SERVICES.filter((s) => s.id !== service.id).slice(0, 4),
    [service.id],
  );

  return (
    <div className="bg-[var(--color-bg)] pb-20">
      {/* 1. Editorial Masthead */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-cream-soft)] py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-gold)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Treatments (12)
          </Link>

          <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-gold)]">
                {service.number} · Villivakkam, Chennai
              </span>
              <h1 className="mt-2 text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.06] tracking-[-0.02em] text-[var(--color-ink)]">
                {service.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-ink-muted)]">
                {service.summary}
              </p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {service.details}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenBooking(service.title)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#181512] px-6 py-3 text-xs font-medium text-[#FAF7F2] shadow-sm transition hover:bg-[var(--color-gold)] hover:text-[#181512]"
                >
                  <Calendar className="h-4 w-4" strokeWidth={1.75} />
                  Book {service.title}
                </button>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-white px-5 py-3 text-xs font-medium text-[var(--color-ink)] transition hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
                >
                  Visit Villivakkam Clinic
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className="mx-auto w-full max-w-[380px] overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[#181512] shadow-[0_24px_60px_rgba(24,21,18,0.12)]"
                style={{ aspectRatio: String(primaryProof?.aspectRatio ?? service.aspectRatio ?? 1) }}
              >
                <ProofReveal
                  beforeSrc={primaryProof?.beforeImage}
                  afterSrc={primaryProof?.afterImage ?? service.image}
                  alt={service.title}
                  mode={primaryProof?.revealMode ?? 'fade'}
                  beforeLabel={primaryProof?.beforeLabel}
                  afterLabel={primaryProof?.afterLabel}
                  aspectRatio={primaryProof?.aspectRatio ?? service.aspectRatio}
                  interactive
                  autoPlay
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Clinical Breakdown: Who it's for, Steps, Sessions, Recovery, Risks, Practitioner */}
      <section className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[var(--color-border)] bg-white p-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[var(--color-gold)]">
              <CheckCircle2 className="h-4 w-4" />
              Who It&apos;s For
            </span>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {detail.whoFor.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-gold)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[var(--color-border)] bg-white p-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[var(--color-gold)]">
              <ListChecks className="h-4 w-4" />
              Step-by-Step Process
            </span>
            <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {detail.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="font-mono text-xs font-semibold text-[var(--color-gold)]">
                    0{i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-cream-soft)] p-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[var(--color-gold)]">
              <Clock className="h-4 w-4" />
              Sessions &amp; Timeline
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {detail.sessions}
            </p>
          </div>

          <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-cream-soft)] p-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[var(--color-gold)]">
              <ShieldCheck className="h-4 w-4" />
              Recovery &amp; Aftercare
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {detail.recovery}
            </p>
          </div>

          <div className="rounded-3xl border border-[var(--color-border)] bg-white p-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[var(--color-gold)]">
              <AlertCircle className="h-4 w-4" />
              Risks &amp; Considerations
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {detail.risks}
            </p>
          </div>

          <div className="rounded-3xl border border-[var(--color-border)] bg-white p-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[var(--color-gold)]">
              <UserCheck className="h-4 w-4" />
              Who Performs It
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {detail.performedBy}
            </p>
          </div>
        </div>

        {/* Common Questions */}
        <div className="mt-8 rounded-3xl border border-[var(--color-border)] bg-white p-6 md:p-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[var(--color-gold)]">
            <HelpCircle className="h-4 w-4" />
            Common Questions
          </span>
          <h2 className="mt-2 text-2xl text-[var(--color-ink)]">
            {service.title} FAQ
          </h2>
          <div className="mt-4 divide-y divide-[var(--color-border)]">
            {detail.faqs.map((faq) => (
              <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
                <h3 className="text-sm font-semibold text-[var(--color-ink)]">{faq.question}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Explore Other Treatments */}
        <div className="mt-10">
          <h2 className="text-xl text-[var(--color-ink)]">Other Treatments at Seira Wellness</h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/services/${item.id}`}
                className="group flex items-center justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-cream-soft)] px-4 py-3.5 transition-colors hover:border-[var(--color-gold)]"
              >
                <div>
                  <span className="font-mono text-[11px] text-[var(--color-gold)]">{item.number}</span>
                  <p className="text-sm font-medium text-[var(--color-ink)] group-hover:text-[var(--color-gold)]">
                    {item.title}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[var(--color-ink-muted)] group-hover:text-[var(--color-gold)]" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
