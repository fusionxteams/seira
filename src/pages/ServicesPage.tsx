import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Calendar, Check } from 'lucide-react';
import { LiquidTabs } from '@/components/liquid-tabs';
import { SERVICES, type ServiceItem } from '../data/siteData';
import '../lib/magnetic/magnetic.css';

interface ServicesPageProps {
  onOpenBooking: (treatment?: string) => void;
}

type GroupKey = 'all' | 'face' | 'hair' | 'body';

const GROUP_IDS: Record<Exclude<GroupKey, 'all'>, string[]> = {
  face: ['skin-treatments', 'anti-aging-solutions', 'semi-permanent-makeup'],
  hair: ['hair-treatments'],
  body: ['cosmetic-surgery', 'laser-treatments', 'obesity-treatment'],
};

// Spatial archipelago coordinates (%) so the 7 magnetic capsules float organically without overlapping
const CAPSULE_COORDS: { x: number; y: number; tag: string }[] = [
  { x: 22, y: 24, tag: 'Skin & Face' },
  { x: 52, y: 18, tag: 'Skin & Face' },
  { x: 78, y: 30, tag: 'Hair & Scalp' },
  { x: 26, y: 52, tag: 'Laser & Body' },
  { x: 56, y: 46, tag: 'Skin & Face' },
  { x: 77, y: 62, tag: 'Laser & Body' },
  { x: 40, y: 74, tag: 'Laser & Body' },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function ServicesPage({ onOpenBooking }: ServicesPageProps) {
  const [group, setGroup] = useState<GroupKey>('all');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number>(0);

  const fluxCanvasRef = useRef<HTMLCanvasElement>(null);
  const capsuleRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });

  const base = import.meta.env.BASE_URL;
  const imgUrl = (p: string) => `${base}${p.replace(/^\//, '')}`;

  const isSpotlight = group !== 'all' || activeId !== null;

  // 1. Live Magnetic Vector-Flux Field Canvas + 3D Capsule Force-Field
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

      // Soft warm golden radial aura following cursor
      if (ptr.active) {
        const aura = ctx.createRadialGradient(px, py, 0, px, py, 340);
        aura.addColorStop(0, 'rgba(201, 144, 24, 0.14)');
        aura.addColorStop(0.45, 'rgba(201, 144, 24, 0.05)');
        aura.addColorStop(1, 'rgba(201, 144, 24, 0)');
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, w, h);
      }

      // Flowing silk-gold magnetic contour ribbons (zero needle/tick grid)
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
        capsuleRefs.current.forEach((el, i) => {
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
              targetRx = (0.5 - ny) * 14;
              targetRy = (nx - 0.5) * 16;
              targetSc = 1.06;
              targetTx = (nx - 0.5) * 8;
              targetTy = (ny - 0.5) * 8;
              el.style.setProperty('--sx', `${(nx * 100).toFixed(1)}%`);
              el.style.setProperty('--sy', `${(ny * 100).toFixed(1)}%`);
            } else if (dist < 360 && dist > 1) {
              const force = ((360 - dist) / 360) * 18;
              targetTx = -(dx / dist) * force;
              targetTy = -(dy / dist) * force;
              targetRy = -(dx / dist) * 4;
              targetRx = (dy / dist) * 4;
            }
          }

          st.tx += (targetTx - st.tx) * 0.14;
          st.ty += (targetTy - st.ty) * 0.14;
          st.rx += (targetRx - st.rx) * 0.14;
          st.ry += (targetRy - st.ry) * 0.14;
          st.sc += (targetSc - st.sc) * 0.14;

          el.style.transform = `translate(-50%, -50%) translate3d(${st.tx.toFixed(
            2,
          )}px, ${st.ty.toFixed(2)}px, 0) rotateX(${st.rx.toFixed(2)}deg) rotateY(${st.ry.toFixed(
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
  const dockService = SERVICES[hoveredIdx] ?? SERVICES[0];

  const handleGroupChange = (next: GroupKey) => {
    setGroup(next);
    if (next === 'all') {
      setActiveId(null);
    } else {
      setActiveId(GROUP_IDS[next][0] ?? null);
    }
  };

  const stepSpotlight = (dir: 1 | -1) => {
    const nextIdx = (currentIdx + dir + spotlightPool.length) % spotlightPool.length;
    setActiveId(spotlightPool[nextIdx].id);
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
          <span className="mg-eyebrow">07 Clinical Disciplines &middot; Magnetic Field</span>
          <h1 className="mg-title">
            {isSpotlight ? currentService.title : 'Aesthetic Care, Designed Around You'}
          </h1>
        </div>

        <LiquidTabs
          label="Filter treatments by concern"
          value={group}
          onValueChange={(v) => handleGroupChange(v as GroupKey)}
          tabs={[
            { value: 'all', label: 'All (07)' },
            { value: 'face', label: 'Skin & Face' },
            { value: 'hair', label: 'Hair & Scalp' },
            { value: 'body', label: 'Laser & Body' },
          ]}
        />
      </header>

      <AnimatePresence mode="wait">
        {!isSpotlight ? (
          <motion.div
            key="magnetic-archipelago"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            {/* Desktop: Levitating Magnetic Capsule Archipelago */}
            <div className="mg-stage" aria-label="Magnetic treatment archipelago">
              {SERVICES.map((srv, idx) => {
                const pos = CAPSULE_COORDS[idx] ?? CAPSULE_COORDS[0];
                return (
                  <button
                    key={srv.id}
                    ref={(el) => {
                      capsuleRefs.current[idx] = el;
                    }}
                    type="button"
                    className={`mg-capsule${hoveredIdx === idx ? ' is-hot' : ''}`}
                    style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onFocus={() => setHoveredIdx(idx)}
                    onClick={() => setActiveId(srv.id)}
                  >
                    <div className="mg-spec" aria-hidden="true" />
                    <div className="mg-capsule-orb">
                      <img src={imgUrl(srv.image)} alt={srv.title} />
                    </div>
                    <div>
                      <span className="mg-capsule-num">
                        {srv.number} &middot; {pos.tag}
                      </span>
                      <span className="mg-capsule-name">{srv.title}</span>
                      <span className="mg-capsule-sub">{srv.focusAreas[0]}</span>
                    </div>
                  </button>
                );
              })}

              {/* Floating Magnetic Inspector Dock */}
              <div className="mg-dock" aria-live="polite">
                <div className="mg-dock-left">
                  <span className="mg-dock-num">{dockService.number}</span>
                  <div className="min-w-0">
                    <div className="mg-dock-title">{dockService.title}</div>
                    <div className="mg-dock-areas">{dockService.focusAreas.join(' · ')}</div>
                  </div>
                </div>
                <span className="mg-dock-cue">Click to Focus &rarr;</span>
              </div>
            </div>

            {/* Mobile: Compact Magnetic Capsules */}
            <div className="mg-mobile-list">
              {SERVICES.map((srv, idx) => {
                const pos = CAPSULE_COORDS[idx] ?? CAPSULE_COORDS[0];
                return (
                  <button
                    key={srv.id}
                    type="button"
                    className="mg-mobile-capsule"
                    onClick={() => setActiveId(srv.id)}
                  >
                    <img src={imgUrl(srv.image)} alt={srv.title} />
                    <div className="min-w-0 flex-1">
                      <span className="mg-capsule-num">
                        {srv.number} &middot; {pos.tag}
                      </span>
                      <span className="mg-capsule-name">{srv.title}</span>
                      <span className="mg-capsule-sub">{srv.focusAreas.join(' · ')}</span>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#b8862d]" />
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.section
            key={`spotlight-${currentService.id}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.35, ease: EASE }}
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
                Back to All (07) Field
              </button>

              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#b8862d]">
                Focus {String(currentIdx + 1).padStart(2, '0')} /{' '}
                {String(spotlightPool.length).padStart(2, '0')}
              </span>
            </div>

            <div className="mg-spot-grid">
              <div
                className="mg-spot-visual"
                onPointerMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  const nx = (e.clientX - r.left) / Math.max(1, r.width);
                  const ny = (e.clientY - r.top) / Math.max(1, r.height);
                  e.currentTarget.style.setProperty('--sx', `${(nx * 100).toFixed(1)}%`);
                  e.currentTarget.style.setProperty('--sy', `${(ny * 100).toFixed(1)}%`);
                  e.currentTarget.style.transform = `perspective(1000px) rotateX(${(
                    (0.5 - ny) *
                    7
                  ).toFixed(2)}deg) rotateY(${((nx - 0.5) * 8).toFixed(2)}deg)`;
                }}
                onPointerLeave={(e) => {
                  e.currentTarget.style.transform = '';
                }}
              >
                <img src={imgUrl(currentService.image)} alt={currentService.title} />
                <div className="mg-spec" aria-hidden="true" />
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
