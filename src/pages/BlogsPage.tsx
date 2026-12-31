import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, BookOpen, Check, Clock, X } from 'lucide-react';
import { LiquidTabs } from '@/components/liquid-tabs';
import { ProofReveal } from '@/components/ProofReveal';
import { BLOG_ARTICLES, BLOGS_PAGE_COPY, type BlogArticle } from '../data/siteData';

export function BlogsPage() {
  const { slug } = useParams<{ slug?: string }>();
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(BLOG_ARTICLES.map((a) => a.category).filter(Boolean)))],
    [],
  );
  const [category, setCategory] = useState<string>('All');
  const [hoveredId, setHoveredId] = useState<string | null>(BLOG_ARTICLES[0]?.id ?? null);
  const [drawerArticle, setDrawerArticle] = useState<BlogArticle | null>(() => {
    if (!slug) return null;
    return BLOG_ARTICLES.find((a) => a.slug === slug || a.id === slug) ?? null;
  });
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    if (!slug) return;
    const match = BLOG_ARTICLES.find((a) => a.slug === slug || a.id === slug) ?? null;
    if (match) setDrawerArticle(match);
  }, [slug]);

  const visibleArticles =
    category === 'All'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((article) => article.category === category);

  useEffect(() => {
    if (!drawerArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerArticle]);

  return (
    <div className="bg-[var(--color-bg)]">
      {/* 1. Minimalist Editorial Masthead + @hairline/liquid-tabs */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-cream-soft)] py-14 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 lg:flex-row lg:items-end lg:px-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-gold)]">
              <BookOpen className="h-3.5 w-3.5" strokeWidth={1.5} />
              {BLOGS_PAGE_COPY.eyebrow}
            </span>
            <h1 className="mt-2 text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.04] tracking-[-0.02em] text-[var(--color-ink)]">
              {BLOGS_PAGE_COPY.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)]">
              {BLOGS_PAGE_COPY.subtitle}
            </p>
          </div>

          {categories.length > 1 && (
            <LiquidTabs
              label="Journal category filter"
              tabs={categories.map((item) => ({ value: item, label: item }))}
              value={category}
              onValueChange={(val) => {
                setCategory(val);
                const first =
                  val === 'All'
                    ? BLOG_ARTICLES[0]
                    : BLOG_ARTICLES.find((article) => article.category === val);
                setHoveredId(first?.id ?? null);
              }}
            />
          )}
        </div>
      </section>

      {/* 2. 2026 Kinetic Full-Width Editorial Rows + Floating Cover Reveal */}
      <section className="mx-auto max-w-7xl px-6 py-10 md:px-12 md:py-16">
        {visibleArticles.length === 0 ? (
          <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-cream-soft)] p-12 text-center">
            <p className="font-[var(--font-display)] text-2xl text-[var(--color-ink)]">
              No journal articles published yet.
            </p>
            <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
              Publish posts in WordPress Admin &rarr; Posts to display them here automatically.
            </p>
          </div>
        ) : (
        <div className="group/journal divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {visibleArticles.map((article, index) => {
            const isHovered = hoveredId === article.id;
            const num = String(index + 1).padStart(2, '0');

            return (
              <div
                key={article.id}
                onMouseEnter={() => setHoveredId(article.id)}
                onClick={() => {
                  setReadProgress(0);
                  setDrawerArticle(article);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setReadProgress(0);
                    setDrawerArticle(article);
                  }
                }}
                className="group relative flex cursor-pointer flex-col gap-6 py-8 transition-opacity duration-300 group-hover/journal:opacity-30 hover:!opacity-100 md:flex-row md:items-center md:justify-between md:py-11"
              >
                {/* Mobile cover image */}
                <div
                  style={{ aspectRatio: String(article.aspectRatio ?? 16 / 9) }}
                  className={`mx-auto w-full overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[#181512] md:hidden ${
                    (article.aspectRatio ?? 16 / 9) > 1.2 ? 'max-w-full' : 'max-w-[340px]'
                  }`}
                >
                  <ProofReveal
                    afterSrc={article.image}
                    alt={article.title}
                    aspectRatio={article.aspectRatio}
                    compact
                  />
                </div>

                {/* Left: Number + Meta + Kinetic Headline */}
                <div className="flex flex-1 items-start gap-5 md:gap-8">
                  <span className="mt-2 text-xs font-medium tabular-nums text-[var(--color-gold)]">
                    {num}
                  </span>

                  <div className="max-w-2xl transition-transform duration-300 md:group-hover:translate-x-2">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--color-ink-muted)]">
                      <span className="font-medium text-[var(--color-gold)]">
                        {article.category}
                      </span>
                      <span>·</span>
                      <span>{article.date}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" strokeWidth={1.5} />
                        {article.readTime}
                      </span>
                    </div>

                    <h2 className="mt-2.5 text-[clamp(1.65rem,2.9vw,2.65rem)] leading-[1.14] tracking-[-0.015em] text-[var(--color-ink)]">
                      {article.title}
                    </h2>

                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                {/* Right: Inline Floating Editorial Cover Reveal (Desktop) + Action Pill */}
                <div className="flex items-center justify-between gap-6 md:justify-end">
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.94, x: 16 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.94, x: 16 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className={`hidden overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] shadow-[0_20px_50px_rgba(24,21,18,0.12)] lg:block ${
                          (article.aspectRatio ?? 16 / 9) > 1.2 ? 'h-36 w-64' : 'h-48 w-48'
                        }`}
                      >
                        <ProofReveal
                          afterSrc={article.image}
                          alt={article.title}
                          aspectRatio={article.aspectRatio}
                          compact
                          className="!bg-[var(--color-surface-muted)]"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-ink)] transition-all duration-300 group-hover:border-[var(--color-gold)] group-hover:bg-[var(--color-gold)] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        )}
      </section>

      {/* 3. Distraction-Free Editorial Reader Drawer */}
      <AnimatePresence>
        {drawerArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerArticle(null)}
            className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-drawer-title"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              onScroll={(e) => {
                const el = e.currentTarget;
                const max = el.scrollHeight - el.clientHeight;
                setReadProgress(
                  max > 0 ? Math.min(100, Math.round((el.scrollTop / max) * 100)) : 100
                );
              }}
              className="relative h-full w-full max-w-xl overflow-y-auto border-l border-[var(--color-border)] bg-[var(--color-bg)]"
            >
              <div className="sticky top-0 z-10 h-1 w-full bg-[var(--color-cream)]">
                <div
                  className="h-full bg-[var(--color-gold)] transition-[width] duration-150"
                  style={{ width: `${readProgress}%` }}
                />
              </div>

              <div className="p-6 md:p-10">
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-cream)] px-3 py-1 text-xs font-medium text-[var(--color-gold)]">
                    {drawerArticle.category} · {drawerArticle.readTime}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerArticle(null)}
                    className="cursor-pointer rounded-full border border-[var(--color-border)] p-2 text-[var(--color-ink-muted)] transition-colors hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
                    aria-label="Close article"
                  >
                    <X className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>

                <h2
                  id="article-drawer-title"
                  className="mt-5 text-3xl leading-snug text-[var(--color-ink)]"
                >
                  {drawerArticle.title}
                </h2>
                <p className="mt-2 text-xs text-[var(--color-ink-muted)]">
                  Published {drawerArticle.date}
                </p>

                <div
                  style={{ aspectRatio: String(drawerArticle.aspectRatio ?? 16 / 9) }}
                  className={`mx-auto mt-6 w-full overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[#181512] ${
                    (drawerArticle.aspectRatio ?? 16 / 9) > 1.2 ? '' : 'max-w-[420px]'
                  }`}
                >
                  <ProofReveal
                    key={drawerArticle.id}
                    beforeSrc={drawerArticle.beforeImage}
                    afterSrc={drawerArticle.image}
                    alt={drawerArticle.title}
                    mode={drawerArticle.revealMode ?? 'fade'}
                    beforeLabel={drawerArticle.beforeLabel}
                    afterLabel={drawerArticle.afterLabel}
                    aspectRatio={drawerArticle.aspectRatio}
                    interactive
                    autoPlay
                  />
                </div>

                <div className="mt-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-cream-soft)] p-5">
                  <p className="text-xs font-medium text-[var(--color-gold)]">Key Takeaways</p>
                  <ul className="mt-3 flex flex-col gap-2">
                    {drawerArticle.takeaways.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm text-[var(--color-ink)]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-gold)]"
                          strokeWidth={1.75}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-col gap-4 text-base leading-relaxed text-[var(--color-ink-muted)]">
                  {drawerArticle.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
