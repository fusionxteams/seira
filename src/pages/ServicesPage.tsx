import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Calendar, Check } from 'lucide-react';
import { LiquidTabs } from '@/components/liquid-tabs';
import { ProofReveal } from '@/components/ProofReveal';
import { SERVICES, type ProofCase, type ServiceItem } from '../data/siteData';
import '../lib/magnetic/magnetic.css';

interface ServicesPageProps {
  onOpenBooking: (treatment?: string) => void;
}

type GroupKey = 'all' | 'hair' | 'face' | 'body' | 'allied';
type CategoryKey = Exclude<GroupKey, 'all'>;

const GROUP_IDS: Record<CategoryKey, string[]> = {
  hair: ['hair-treatments'],
  face: ['cosmetic-surgery', 'anti-aging-solutions', 'semi-permanent-makeup'],
  body: ['skin-treatments', 'laser-treatments', 'obesity-treatment'],
  allied: ['acupuncture', 'counselling', 'physiotherapy', 'general-physician', 'reflexology'],
};

const GROUP_LABELS: Record<CategoryKey, string> = {
  hair: 'Hair & Scalp',
  face: 'Face & Aesthetics',
  body: 'Skin & Body',
  allied: 'Holistic & Medical',
};

function getCategoryOf(serviceId: string): CategoryKey {
  if (GROUP_IDS.hair.includes(serviceId)) return 'hair';
  if (GROUP_IDS.face.includes(serviceId)) return 'face';
  if (GROUP_IDS.body.includes(serviceId)) return 'body';
  return 'allied';
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function ServicesPage({ onOpenBooking }: ServicesPageProps) {
  const { hash } = useLocation();
  const [group, setGroup] = useState<GroupKey>('all');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number>(0);
  const [proofIdx, setProofIdx] = useState<number>(0);
  const [mobileInfoOpen, setMobileInfoOpen] = useState<boolean>(false);

  useEffect(() => {
    const id = hash.replace(/^#/, '');
    if (!id) return;
    const idx = SERVICES.findIndex((s) => s.id === id);
    if (idx !== -1) {
      setHoveredIdx(idx);
      setActiveId(id);
      setGroup(getCategoryOf(id));
      setProofIdx(0);
    }
  }, [hash]);

  const fluxCanvasRef = useRef<HTMLCanvasElement>(null);
  const arcRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });

  const base = import.meta.env.BASE_URL;
  const imgUrl = (p: string) => (p.startsWith(base) ? p : `${base}${p.replace(/^\//, '')}`);

  const isSpotlight = group !== 'all' || activeId !== null;

  // Flowing silk-gold contour ribbons + 3D Magnetic Arc physics
  useEffect(() => {
    const canvas = fluxCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(pointer: fine)').matches;

    const states = SERVICES.map(() => ({ tx: 0, ty: 0, rx: 0, ry: 0, sc: 1 }));
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const drawFlux = (t: number) => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const ptr = pointerRef.current;
      const rect = canvas.getBoundingClientRect();
      const px = ptr.x - rect.left;
      const py = ptr.y - rect.top;

      if (ptr.active) {
        const aura = ctx.createRadialGradient(px, py, 0, px, py, 340);
        aura.addColorStop(0, 'rgba(201, 144, 24, 0.14)');
        aura.addColorStop(0.45, 'rgba(201, 144, 24, 0.05)');
        aura.addColorStop(1, 'rgba(201, 144, 24, 0)');
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, w, h);
      }

      const lines = 7;
      for (let i = 0; i < lines; i++) {
        const baseY = h * (0.16 + i * 0.115);
        const alpha = 0.08 + (i % 3) * 0.035;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 18) {
          let y =
            baseY +
            Math.sin(x * 0.0032 + t * 0.00055 + i * 0.85) * 26 +
            Math.cos(x * 0.0018 - t * 0.00035 + i) * 14;

          if (ptr.active) {
            const dx = px - x;
            const dy = py - y;
            const dist = Math.hypot(dx, dy);
            if (dist < 260) {
              const pull = (1 - dist / 260) ** 2;
              y += dy * pull * 0.34;
            }
          }

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(184, 134, 45, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    };

    const tick = (t: number) => {
      drawFlux(t);

      if (!isSpotlight && !reduced && fine) {
        const ptr = pointerRef.current;
        arcRefs.current.forEach((el, i) => {
          if (!el) return;
          const st = states[i];
          let targetTx = 0;
          let targetTy = 0;
          let targetRx = 0;
          let targetRy = 0;
          let targetSc = 1;

          if (ptr.active) {
            const r = el.getBoundingClientRect();
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height / 2;
            const dx = ptr.x - cx;
            const dy = ptr.y - cy;
            const dist = Math.hypot(dx, dy);
            const inside =
              ptr.x >= r.left && ptr.x <= r.right && ptr.y >= r.top && ptr.y <= r.bottom;

            if (inside) {
              const nx = (ptr.x - r.left) / Math.max(1, r.width);
              const ny = (ptr.y - r.top) / Math.max(1, r.height);
              targetRx = (0.5 - ny) * 8;
              targetRy = (nx - 0.5) * 10;
              targetSc = 1.03;
              targetTx = (nx - 0.5) * 10;
              el.style.setProperty('--sx', `${(nx * 100).toFixed(1)}%`);
              el.style.setProperty('--sy', `${(ny * 100).toFixed(1)}%`);
            } else if (dist < 280 && dist > 1) {
              const force = ((280 - dist) / 280) * 10;
              targetTx = -(dx / dist) * force;
              targetTy = -(dy / dist) * (force * 0.45);
            }
          }

          st.tx += (targetTx - st.tx) * 0.14;
          st.ty += (targetTy - st.ty) * 0.14;
          st.rx += (targetRx - st.rx) * 0.14;
          st.ry += (targetRy - st.ry) * 0.14;
          st.sc += (targetSc - st.sc) * 0.14;

          el.style.transform = `translate3d(${st.tx.toFixed(2)}px, ${st.ty.toFixed(
            2,
          )}px, 0) rotateX(${st.rx.toFixed(2)}deg) rotateY(${st.ry.toFixed(
            2,
          )}deg) scale(${st.sc.toFixed(3)})`;
        });
      }

      raf = requestAnimationFrame(tick);
    };

    if (reduced) {
      drawFlux(0);
    } else {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [isSpotlight]);

  const groupServices: ServiceItem[] = useMemo(() => {
    if (group === 'all') return SERVICES;
    return SERVICES.filter((s) => GROUP_IDS[group].includes(s.id));
  }, [group]);

  const spotlightPool = group !== 'all' ? groupServices : SERVICES;
  const currentIdx = Math.max(
    0,
    spotlightPool.findIndex((s) => s.id === activeId),
  );
  const currentService = spotlightPool[currentIdx] ?? spotlightPool[0];
  const previewService = SERVICES[hoveredIdx] ?? SERVICES[0];
  const previewCat = getCategoryOf(previewService.id);

  const activeProofs: ProofCase[] =
    currentService.proofGallery && currentService.proofGallery.length > 0
      ? currentService.proofGallery
      : [
          {
            id: currentService.id,
            title: currentService.title,
            beforeImage: currentService.image,
            afterImage: currentService.image,
            revealMode: 'fade',
            aspectRatio: currentService.aspectRatio,
          },
        ];
  const safeProofIdx = proofIdx % activeProofs.length;
  const activeProof = activeProofs[safeProofIdx];

  // Clicking any treatment syncs LiquidTabs to that treatment's concern category!
  const focusTreatment = (serviceId: string) => {
    setGroup(getCategoryOf(serviceId));
    setActiveId(serviceId);
    setProofIdx(0);
  };

  const handleGroupChange = (next: GroupKey) => {
    setGroup(next);
    setProofIdx(0);
    if (next === 'all') {
      setActiveId(null);
    } else {
      setActiveId(GROUP_IDS[next][0] ?? null);
    }
  };

  const stepSpotlight = (dir: 1 | -1) => {
    const nextIdx = (currentIdx + dir + spotlightPool.length) % spotlightPool.length;
    setActiveId(spotlightPool[nextIdx].id);
    setProofIdx(0);
  };

  return (
    <div
      className="mg-root -mt-20"
      onPointerMove={(e) => {
        pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
    >
      <canvas ref={fluxCanvasRef} className="mg-flux-canvas" aria-hidden="true" />
      <div className="mg-grain" aria-hidden="true" />

      <header className="mg-topbar">
        <div>
          <span className="mg-eyebrow">12 Clinical Disciplines &middot; Magnetic Field</span>
          <h1 className="mg-title">
            {isSpotlight ? currentService.title : 'Aesthetic Care, Designed Around You'}
          </h1>
        </div>

        <LiquidTabs
          label="Filter treatments by concern"
          value={group}
          onValueChange={(v) => handleGroupChange(v as GroupKey)}
          tabs={[
            { value: 'all', label: 'All (12)' },
            { value: 'hair', label: 'Hair & Scalp' },
            { value: 'face', label: 'Face & Aesthetics' },
            { value: 'body', label: 'Skin & Body' },
            { value: 'allied', label: 'Holistic & Medical' },
          ]}
        />
      </header>

      <AnimatePresence mode="wait">
        {!isSpotlight ? (
          <motion.section
            key="magnetic-arc-layout"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.16, ease: EASE }}
            className="mg-layout"
            aria-label="Magnetic treatment showcase"
          >
            {/* Left: Live 3D Magnetic Preview Plate */}
            <div
              className={`mg-preview-plate${mobileInfoOpen ? ' is-info-open' : ''}`}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                const nx = (e.clientX - r.left) / Math.max(1, r.width);
                const ny = (e.clientY - r.top) / Math.max(1, r.height);
                e.currentTarget.style.setProperty('--sx', `${(nx * 100).toFixed(1)}%`);
                e.currentTarget.style.setProperty('--sy', `${(ny * 100).toFixed(1)}%`);
                e.currentTarget.style.transform = `perspective(1000px) rotateX(${(
                  (0.5 - ny) *
                  6
                ).toFixed(2)}deg) rotateY(${((nx - 0.5) * 7).toFixed(2)}deg)`;
              }}
              onPointerLeave={(e) => {
                e.currentTarget.style.transform = '';
              }}
            >
              <div className="mg-spec" aria-hidden="true" />
              <div className="mg-preview-media">
                <ProofReveal
                  key={previewService.id}
                  beforeSrc={previewService.proofGallery?.[0]?.beforeImage}
                  afterSrc={
                    previewService.proofGallery?.[0]?.afterImage ??
                    previewService.previewImage ??
                    previewService.image
                  }
                  alt={previewService.title}
                  mode={previewService.proofGallery?.[0]?.revealMode ?? 'fade'}
                  beforeLabel={previewService.proofGallery?.[0]?.beforeLabel}
                  afterLabel={previewService.proofGallery?.[0]?.afterLabel}
                  aspectRatio={0.8}
                  interactive
                  autoPlay
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMobileInfoOpen((o) => !o);
                  }}
                  className="absolute bottom-3 right-3 z-25 rounded-full border border-[#E5C158]/55 bg-[#141210]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#E5C158] shadow-md backdrop-blur-md md:hidden"
                >
                  {mobileInfoOpen ? 'Hide Info' : 'Info & Book'}
                </button>
              </div>
              <div
                role="button"
                tabIndex={0}
                className="mg-preview-info cursor-pointer"
                onClick={() => focusTreatment(previewService.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    focusTreatment(previewService.id);
                  }
                }}
              >
                <div className="mg-preview-kicker">
                  <span>
                    {previewService.number} &middot; {GROUP_LABELS[previewCat]}
                  </span>
                  <span className="hidden md:inline">Click to Focus &rarr;</span>
                  <span className="inline-flex items-center gap-1.5 md:hidden" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      aria-label="Previous service"
                      onClick={() => setHoveredIdx((i) => (i - 1 + SERVICES.length) % SERVICES.length)}
                      className="flex h-6 w-6 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white"
                    >
                      <ArrowLeft className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next service"
                      onClick={() => setHoveredIdx((i) => (i + 1) % SERVICES.length)}
                      className="flex h-6 w-6 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white"
                    >
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </span>
                </div>
                <h2>{previewService.title}</h2>
                <p>{previewService.summary}</p>
                <div className="mt-2.5 flex items-center gap-2 md:hidden" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(previewService.title)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#E5C158] px-3 py-1.5 text-[11px] font-semibold text-[#141210]"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    Book Now
                  </button>
                  <button
                    type="button"
                    onClick={() => focusTreatment(previewService.id)}
                    className="inline-flex items-center justify-center gap-1 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[11px] font-medium text-white"
                  >
                    Details &rarr;
                  </button>
                </div>
                <div className="mg-preview-areas">
                  {previewService.focusAreas.map((area) => (
                    <span key={area}>{area}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Horizontal Pill Rail on Mobile / 2-Col Grid on Desktop */}
            <div className="mg-arc" role="list" aria-label="Treatment list">
              {SERVICES.map((srv, idx) => {
                const cat = getCategoryOf(srv.id);
                return (
                  <button
                    key={srv.id}
                    ref={(el) => {
                      arcRefs.current[idx] = el;
                    }}
                    type="button"
                    className={`mg-arc-item${hoveredIdx === idx ? ' is-hot' : ''}`}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onFocus={() => setHoveredIdx(idx)}
                    onClick={() => {
                      if (window.matchMedia('(max-width: 900px)').matches) {
                        setHoveredIdx(idx);
                      } else {
                        focusTreatment(srv.id);
                      }
                    }}
                  >
                    <div className="mg-spec" aria-hidden="true" />
                    <div className="mg-arc-left">
                      <div className="mg-capsule-orb">
                        <img src={imgUrl(srv.image)} alt={srv.title} />
                      </div>
                      <div className="min-w-0">
                        <span className="mg-capsule-num">{srv.number}</span>
                        <span className="mg-capsule-name">{srv.title}</span>
                      </div>
                    </div>
                    <span className="mg-arc-cat">{GROUP_LABELS[cat]} &rarr;</span>
                  </button>
                );
              })}
            </div>
          </motion.section>
        ) : (
          <motion.section
            key={`spotlight-${currentService.id}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.16, ease: EASE }}
            className="mg-spot"
          >
            <div className="mg-spot-bar">
              <button
                type="button"
                className="mg-back"
                onClick={() => {
                  setGroup('all');
                  setActiveId(null);
                }}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to All (12) Field
              </button>

              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#b8862d]">
                {GROUP_LABELS[getCategoryOf(currentService.id)]} &middot;{' '}
                {String(currentIdx + 1).padStart(2, '0')} /{' '}
                {String(spotlightPool.length).padStart(2, '0')}
              </span>
            </div>

            <div className="mg-spot-grid">
              <div>
                <div
                  className="mg-spot-visual"
                  style={{
                    aspectRatio: String(activeProof.aspectRatio ?? 1),
                    maxWidth: (activeProof.aspectRatio ?? 1) > 1.15 ? '380px' : '310px',
                  }}
                >
                  <ProofReveal
                    key={activeProof.id}
                    beforeSrc={activeProof.beforeImage}
                    afterSrc={activeProof.afterImage}
                    alt={`${currentService.title} — ${activeProof.title}`}
                    mode={activeProof.revealMode}
                    beforeLabel={activeProof.beforeLabel}
                    afterLabel={activeProof.afterLabel}
                    aspectRatio={activeProof.aspectRatio}
                    interactive
                    autoPlay
                  />
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
                  <div className="min-w-0">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#b8862d]">
                      {activeProofs.length > 1
                        ? `Verified Proof ${String(safeProofIdx + 1).padStart(2, '0')} / ${String(activeProofs.length).padStart(2, '0')}`
                        : 'Verified Outcome'}{' '}
                      &middot;{' '}
                      {activeProof.revealMode === 'slider' ? 'Drag Slider to Compare' : 'Fade & Slide Reveal'}
                    </span>
                    <p className="mt-0.5 truncate text-xs text-[#181512]/70">{activeProof.title}</p>
                  </div>
                  {activeProofs.length > 1 && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Previous patient proof"
                        className="mg-step-btn"
                        onClick={() =>
                          setProofIdx((p) => (p - 1 + activeProofs.length) % activeProofs.length)
                        }
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next patient proof"
                        className="mg-step-btn"
                        onClick={() => setProofIdx((p) => (p + 1) % activeProofs.length)}
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <div className="mg-spot-num">{currentService.number}</div>
                <h2 className="mg-spot-title">{currentService.title}</h2>
                <p className="mg-spot-summary">{currentService.summary}</p>
                <p className="mg-spot-details">{currentService.details}</p>

                <ul className="mg-focus-list">
                  {currentService.focusAreas.map((area) => (
                    <li key={area}>
                      <Check className="h-3.5 w-3.5 text-[#b8862d]" />
                      {area}
                    </li>
                  ))}
                </ul>

                <div className="mg-spot-actions">
                  <button
                    type="button"
                    className="mg-book-btn"
                    onClick={() => onOpenBooking(currentService.title)}
                  >
                    <Calendar className="h-4 w-4" />
                    Book {currentService.title}
                  </button>

                  {spotlightPool.length > 1 && (
                    <div className="mg-step-nav">
                      <button
                        type="button"
                        aria-label="Previous treatment"
                        className="mg-step-btn"
                        onClick={() => stepSpotlight(-1)}
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next treatment"
                        className="mg-step-btn"
                        onClick={() => stepSpotlight(1)}
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
