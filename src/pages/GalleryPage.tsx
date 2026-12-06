import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ProofReveal } from '@/components/ProofReveal';
import { GALLERY_ITEMS, type GalleryItem } from '../data/siteData';
import '../lib/runway/runway.css';

interface Stop {
  x: number;
  y: number;
  s: number;
  b: number;
  o: number;
}

const WIDE: Record<number, Stop> = {
  [-2]: { x: -18.5, y: 7, s: 0.56, b: 4.5, o: 0.36 },
  [-1]: { x: -11.5, y: 3, s: 0.76, b: 1.8, o: 0.84 },
  0: { x: 0, y: 0, s: 1, b: 0, o: 1 },
  1: { x: 11.5, y: 3, s: 0.76, b: 1.8, o: 0.84 },
  2: { x: 18.5, y: 7, s: 0.56, b: 4.5, o: 0.36 },
  3: { x: 28, y: 12, s: 0.4, b: 9, o: 0 },
};

const NARROW: Record<number, Stop> = {
  [-2]: { x: -40, y: 8, s: 0.52, b: 5, o: 0 },
  [-1]: { x: -24, y: 3, s: 0.74, b: 1.8, o: 0.78 },
  0: { x: 0, y: 0, s: 1, b: 0, o: 1 },
  1: { x: 24, y: 3, s: 0.74, b: 1.8, o: 0.78 },
  2: { x: 40, y: 8, s: 0.52, b: 5, o: 0 },
  3: { x: 52, y: 12, s: 0.36, b: 9, o: 0 },
};

function at(stops: Record<number, Stop>, v: number): Stop {
  return stops[Math.max(-2, Math.min(3, v))];
}

const TONES = [
  '#FAF7F2',
  '#F4EDE0',
  '#EFE5D3',
  '#F6EFE2',
  '#EDE2CE',
  '#F5EFE6',
];

const HIGHLIGHTS_BY_CATEGORY: Record<
  GalleryItem['category'],
  { label: string; detail: string; x: number; y: number; side?: 'left' }[][]
> = {
  'Clinic Space': [
    [
      { label: 'Serene Reception', detail: 'Calm sanctuary', x: 50, y: 28 },
      { label: 'Private Lounges', detail: 'Discreet comfort', x: 34, y: 52, side: 'left' },
      { label: 'Sterile Standards', detail: 'Clinical grade', x: 64, y: 74 },
    ],
  ],
  'Hair Results': [
    [
      { label: 'Follicle Vitality', detail: 'Root stimulation', x: 50, y: 24 },
      { label: 'Scalp Micro-Care', detail: 'Density support', x: 36, y: 52, side: 'left' },
      { label: 'Natural Growth', detail: 'Progressive results', x: 60, y: 76 },
    ],
    [
      { label: '1-on-1 Mapping', detail: 'Hairline design', x: 48, y: 26 },
      { label: 'Graft Precision', detail: 'Natural angle flow', x: 62, y: 50 },
      { label: 'Dense Recovery', detail: 'Long-term fullness', x: 38, y: 74, side: 'left' },
    ],
  ],
  'Skin & Body': [
    [
      { label: 'Barrier Renewal', detail: 'Cellular hydration', x: 52, y: 26 },
      { label: 'Tone Clarity', detail: 'Pigment balance', x: 36, y: 50, side: 'left' },
      { label: 'Luminous Finish', detail: 'Even radiance', x: 58, y: 76 },
    ],
    [
      { label: 'Targeted Precision', detail: 'Calibrated protocol', x: 48, y: 26 },
      { label: 'Natural Balance', detail: 'Proportional harmony', x: 64, y: 50 },
      { label: 'Gentle Recovery', detail: 'Minimal downtime', x: 40, y: 74, side: 'left' },
    ],
  ],
};

function highlightsFor(item: GalleryItem, idx: number) {
  const pool = HIGHLIGHTS_BY_CATEGORY[item.category];
  return pool[idx % pool.length];
}

const useNarrow = () => {
  const [n, setN] = useState(false);
  useEffect(() => {
    const q = matchMedia('(max-width: 820px)');
    const f = () => setN(q.matches);
    f();
    q.addEventListener('change', f);
    return () => q.removeEventListener('change', f);
  }, []);
  return n;
};

export function GalleryPage() {
  const count = GALLERY_ITEMS.length;
  const [cur, setCur] = useState(0);
  const [hot, setHot] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const [settled, setSettled] = useState(false);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const narrow = useNarrow();

  const drag = useRef<{ id: number; x0: number } | null>(null);
  const swiped = useRef(false);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = requestAnimationFrame(() => setReady(true));
    const s = setTimeout(() => setSettled(true), 1400);
    return () => {
      cancelAnimationFrame(t);
      clearTimeout(s);
    };
  }, []);

  useEffect(() => {
    if (viewerIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setViewerIndex(null);
      if (e.key === 'ArrowRight') setViewerIndex((prev) => (prev === null ? null : (prev + 1) % count));
      if (e.key === 'ArrowLeft') setViewerIndex((prev) => (prev === null ? null : (prev - 1 + count) % count));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [viewerIndex, count]);

  const go = (next: number) => {
    setCur(((next % count) + count) % count);
    setHot(null);
  };

  const down = (e: PointerEvent) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    drag.current = { id: e.pointerId, x0: e.clientX };
    swiped.current = false;
  };

  const move = (e: PointerEvent) => {
    if (!drag.current || e.pointerId !== drag.current.id) return;
    const dx = e.clientX - drag.current.x0;
    if (Math.abs(dx) < 36) return;
    swiped.current = true;
    drag.current = null;
    go(cur + (dx < 0 ? 1 : -1));
  };

  const up = () => {
    drag.current = null;
    setTimeout(() => {
      swiped.current = false;
    }, 0);
  };

  const activeItem = GALLERY_ITEMS[cur];
  const activeTone = TONES[cur % TONES.length];
  const activeHighlights = highlightsFor(activeItem, cur);
  const viewerItem: GalleryItem | null = viewerIndex !== null ? GALLERY_ITEMS[viewerIndex] : null;

  return (
    <div className="-mt-20">
      <section
        className={`rw${ready ? ' is-ready' : ''}${settled ? ' is-settled' : ''}`}
        style={{ '--tone': activeTone } as CSSProperties}
        aria-roledescription="carousel"
        aria-label="Seira Wellness Gallery Runway"
      >
        <div className="rw-floor" aria-hidden="true" />
        <div className="rw-pool" aria-hidden="true" />
        <div className="rw-grain" aria-hidden="true" />

        <header className="rw-intro">
          <p className="rw-season">
            {String(count).padStart(2, '0')} Curated Moments &middot; Villivakkam, Chennai
          </p>
          <h1 className="rw-title">
            <span>
              <i>Clinical sanctuary,</i>
            </span>
            <span>
              <i>stepped into view.</i>
            </span>
          </h1>
        </header>

        <div className="rw-numeral" aria-hidden="true">
          <span style={{ '--n': cur } as CSSProperties}>
            {GALLERY_ITEMS.map((item, i) => (
              <b key={item.id}>{String(i + 1).padStart(2, '0')}</b>
            ))}
          </span>
        </div>

        <div
          ref={stage}
          className="rw-stage"
          tabIndex={0}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') go(cur + 1);
            if (e.key === 'ArrowLeft') go(cur - 1);
          }}
        >
          {GALLERY_ITEMS.map((item, i) => {
            const rawDiff = (i - cur + count) % count;
            const slot = rawDiff > count / 2 ? rawDiff - count : rawDiff;
            const p = at(narrow ? NARROW : WIDE, slot);
            const front = slot === 0;
            const visibleSide =
              !front &&
              p.o > 0 &&
              (narrow ? Math.abs(slot) === 1 : Math.abs(slot) <= 2);
            const spots = highlightsFor(item, i);

            return (
              <figure
                key={item.id}
                className={`rw-figure${front ? ' is-front cursor-zoom-in' : ''}${visibleSide ? ' is-behind' : ''}`}
                aria-hidden={!front || undefined}
                onClick={
                  front
                    ? () => {
                        if (!swiped.current) setViewerIndex(cur);
                      }
                    : visibleSide
                      ? () => {
                          if (!swiped.current) go(i);
                        }
                      : undefined
                }
                style={
                  {
                    '--x': p.x,
                    '--y': p.y,
                    '--s': p.s,
                    '--b': `${p.b}px`,
                    '--o': p.o,
                    '--i': i,
                    '--d': slot,
                    zIndex: front ? 5 : 4 - Math.min(Math.abs(slot), 3),
                    pointerEvents: front || visibleSide ? 'auto' : 'none',
                  } as CSSProperties
                }
              >
                <div className="rw-body">
                  <div className="rw-frame">
                    <ProofReveal
                      beforeSrc={front ? item.beforeImage : undefined}
                      afterSrc={item.image}
                      alt={item.title}
                      mode="fade"
                      beforeLabel={item.beforeLabel}
                      afterLabel={item.afterLabel}
                      aspectRatio={item.aspectRatio}
                      interactive={false}
                      autoPlay={front}
                      compact
                    />
                  </div>
                  {front &&
                    !item.beforeImage &&
                    spots.map((spot, k) => (
                      <button
                        key={spot.label}
                        type="button"
                        className={`rw-spot${spot.side ? ` rw-spot--${spot.side}` : ''}${
                          hot === k ? ' is-hot' : ''
                        }`}
                        style={
                          {
                            left: `${spot.x}%`,
                            top: `${spot.y}%`,
                            '--k': k,
                          } as CSSProperties
                        }
                        aria-label={`${spot.label} — ${spot.detail}`}
                        onMouseEnter={() => setHot(k)}
                        onMouseLeave={() => setHot(null)}
                        onFocus={() => setHot(k)}
                        onBlur={() => setHot(null)}
                        onClick={() => setHot(hot === k ? null : k)}
                      >
                        <i aria-hidden="true" />
                        <span className="rw-tag">{spot.label}</span>
                      </button>
                    ))}
                </div>
              </figure>
            );
          })}
        </div>

        <div className="rw-look" key={activeItem.id}>
          <p className="rw-count">
            Gallery {String(cur + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            <span>&middot; {activeItem.category}</span>
          </p>
          <h2 className="rw-name">
            <span>{activeItem.title}</span>
          </h2>
          <p className="rw-line">{activeItem.caption}</p>
          <button
            type="button"
            className="rw-all"
            onClick={() => setViewerIndex(cur)}
          >
            <span>Inspect Full View</span>
            <span>&#8599;</span>
          </button>
        </div>

        <ul className="rw-pieces" key={`highlights-${activeItem.id}`}>
          {activeHighlights.map((spot, k) => (
            <li
              key={spot.label}
              className={`rw-piece${hot === k ? ' is-hot' : ''}`}
              style={{ '--k': k } as CSSProperties}
              onMouseEnter={() => setHot(k)}
              onMouseLeave={() => setHot(null)}
            >
              <div className="rw-info">
                <p className="rw-no">0{k + 1} &middot; {spot.detail}</p>
                <h3>{spot.label}</h3>
              </div>
              <button
                type="button"
                className="rw-add"
                aria-label={`Inspect ${activeItem.title}`}
                onClick={() => setViewerIndex(cur)}
              >
                &#8599;
              </button>
            </li>
          ))}
        </ul>

        <nav className="rw-step" aria-label="Gallery navigation">
          <button
            type="button"
            aria-label="Previous gallery item"
            onClick={() => go(cur - 1)}
          >
            &larr;
          </button>
          <div className="rw-ticks" role="tablist" aria-label="Select gallery item">
            {GALLERY_ITEMS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                className={i === cur ? 'is-on' : undefined}
                aria-selected={i === cur}
                aria-label={`Gallery ${String(i + 1).padStart(2, '0')}: ${item.title}`}
                onClick={() => go(i)}
              >
                <i aria-hidden="true" />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Next gallery item"
            onClick={() => go(cur + 1)}
          >
            &rarr;
          </button>
        </nav>

        <p className="rw-hint" aria-hidden="true">
          <i aria-hidden="true" />
          <span>Drag or step</span>
        </p>
      </section>

      {viewerItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={viewerItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setViewerIndex(null)}
        >
          <button
            type="button"
            aria-label="Close fullscreen view"
            onClick={() => setViewerIndex(null)}
            className="absolute right-4 top-4 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/35 bg-[#181512]/90 text-white shadow-lg transition hover:bg-white hover:text-black"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              setViewerIndex((prev) => (prev === null ? 0 : (prev - 1 + count) % count));
            }}
            className="absolute left-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/35 bg-[#181512]/90 text-white shadow-lg transition hover:bg-white hover:text-black sm:left-5"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="relative flex max-h-[90vh] w-[min(92vw,420px)] flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#181512] shadow-2xl md:w-[min(92vw,820px)] md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[4/5] max-h-[62vh] w-full shrink-0 bg-[#141210] md:h-[min(82vh,600px)] md:max-h-none md:w-auto">
              <ProofReveal
                key={viewerItem.id}
                beforeSrc={viewerItem.beforeImage}
                afterSrc={viewerItem.image}
                alt={viewerItem.title}
                mode={viewerItem.revealMode ?? 'fade'}
                beforeLabel={viewerItem.beforeLabel}
                afterLabel={viewerItem.afterLabel}
                aspectRatio={viewerItem.aspectRatio}
                interactive
                autoPlay
              />
            </div>
            <div className="flex min-h-0 flex-1 flex-col justify-center overflow-y-auto border-t border-white/10 px-5 py-4 text-white sm:px-6 md:border-l md:border-t-0 md:p-7">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#E5C158]">
                {viewerItem.category} &middot; {String((viewerIndex ?? 0) + 1).padStart(2, '0')} /{' '}
                {String(count).padStart(2, '0')}
                {viewerItem.beforeImage && (
                  <>
                    {' '}
                    &middot;{' '}
                    {viewerItem.revealMode === 'slider'
                      ? 'Drag Slider to Compare'
                      : 'Fade & Slide Reveal'}
                  </>
                )}
              </p>
              <h3 className="mt-1 font-serif text-lg leading-snug text-white sm:text-xl">
                {viewerItem.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-white/80 sm:text-sm">
                {viewerItem.caption}
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setViewerIndex((prev) => (prev === null ? 0 : (prev + 1) % count));
            }}
            className="absolute right-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/35 bg-[#181512]/90 text-white shadow-lg transition hover:bg-white hover:text-black sm:right-5"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
