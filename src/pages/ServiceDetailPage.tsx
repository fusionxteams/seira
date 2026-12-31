import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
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
  const [openFaq, setOpenFaq] = useState<number>(0);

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

      {/* 2. Clinical Breakdown: Editorial Luxury Cards */}
      <section className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16">
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          <div className="rounded-[28px] border border-[var(--color-border)] bg-[var(--color-cream-soft)] p-7">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-gold)]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              01 · Who It&apos;s For
            </span>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {detail.whoFor.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-gold)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[28px] border border-[#E5C158]/25 bg-[#181512] p-7 text-[#FAF7F2] shadow-[0_24px_60px_rgba(24,21,18,0.12)]">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#E5C158]">
              <ListChecks className="h-3.5 w-3.5" />
              02 · Step-by-Step Process
            </span>
            <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#FAF7F2]/85">
              {detail.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-3 border-b border-white/10 pb-2.5 last:border-b-0 last:pb-0">
                  <span className="font-mono text-xs font-semibold text-[#E5C158]">
                    0{i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-[28px] border border-[var(--color-border)] bg-white p-6">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-gold)]">
              <Clock className="h-3.5 w-3.5" />
              03 · Sessions &amp; Timeline
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {detail.sessions}
            </p>
          </div>

          <div className="rounded-[28px] border border-[var(--color-border)] bg-white p-6">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-gold)]">
              <ShieldCheck className="h-3.5 w-3.5" />
              04 · Recovery &amp; Aftercare
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {detail.recovery}
            </p>
          </div>

          <div className="rounded-[28px] border border-[var(--color-border)] bg-[var(--color-cream-soft)] p-6">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-gold)]">
              <AlertCircle className="h-3.5 w-3.5" />
              05 · Risks &amp; Considerations
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {detail.risks}
            </p>
          </div>

          <div className="rounded-[28px] border border-[#E5C158]/25 bg-[#181512] p-6 text-[#FAF7F2]">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#E5C158]">
              <UserCheck className="h-3.5 w-3.5" />
              06 · Who Performs It
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[#FAF7F2]/85">
              {detail.performedBy}
            </p>
          </div>
        </div>

        {/* Interactive FAQ Accordion */}
        <div className="mt-8 rounded-[28px] border border-[var(--color-border)] bg-[var(--color-cream-soft)] p-7 md:p-8">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-gold)]">
            <HelpCircle className="h-3.5 w-3.5" />
            Common Questions
          </span>
          <h2 className="mt-2 font-[var(--font-display)] text-2xl text-[var(--color-ink)]">
            {service.title} FAQ
          </h2>
          <div className="mt-5 space-y-3">
            {detail.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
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
                        {faq.question}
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
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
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
