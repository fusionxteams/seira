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

const EASE = [0.16, 1, 0.3, 1] as const;

export function ServicesPage({ onOpenBooking }: ServicesPageProps) {
  const [group, setGroup] = useState<GroupKey>('all');
  const [activeId, setActiveId] = useState<string | null>(null);

  const fieldRef = useRef<HTMLDivElement>(null);
  const plateRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const spotVisualRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });

  const base = import.meta.env.BASE_URL;
  const imgUrl = (p: string) => `${base}${p.replace(/^\//, '')}`;

  const isSpotlight = group !== 'all' || activeId !== null;

  // Magnetic 3D force-field loop: repels & tilts plates in 3D + updates specular gold sheen
  useEffect(() => {
    if (isSpotlight) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!matchMedia('(pointer: fine)').matches) return;

    const states = SERVICES.map(() => ({ tx: 0, ty: 0, rx: 0, ry: 0, sc: 1 }));
    let raf = 0;

    const tick = () => {
      const ptr = pointerRef.current;
      plateRefs.current.forEach((el, i) => {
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
            targetRx = (0.5 - ny) * 11;
            targetRy = (nx - 0.5) * 13;
            targetSc = 1.02;
            el.style.setProperty('--sx', `${(nx * 100).toFixed(1)}%`);
            el.style.setProperty('--sy', `${(ny * 100).toFixed(1)}%`);
          } else if (dist < 420 && dist > 1) {
            // Magnetic repulsion on neighboring plates
            const force = ((420 - dist) / 420) * 12;
            targetTx = -(dx / dist) * force;
            targetTy = -(dy / dist) * force;
            targetRy = -(dx / dist) * 3.5;
            targetRx = (dy / dist) * 3.5;
          }
        }

        st.tx += (targetTx - st.tx) * 0.14;
        st.ty += (targetTy - st.ty) * 0.14;
        st.rx += (targetRx - st.rx) * 0.14;
        st.ry += (targetRy - st.ry) * 0.14;
        st.sc += (targetSc - st.sc) * 0.14;

        el.style.transform = `translate3d(${st.tx.toFixed(2)}px, ${st.ty.toFixed(
          2,
        )}px, 0) rotateX(${st.rx.toFixed(2)}deg) rotateY(${st.ry.toFixed(2)}deg) scale(${st.sc.toFixed(3)})`;
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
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
      <div className="mg-grain" aria-hidden="true" />

      <header className="mg-topbar">
        <div>
          <span className="mg-eyebrow">07 Clinical Disciplines &middot; Magnetic</span>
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
          <motion.section
            key="magnetic-all"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="mg-field-wrap"
            aria-label="Magnetic treatment force-field"
          >
            <div ref={fieldRef} className="mg-field">
              {SERVICES.map((srv, idx) => (
                <button
                  key={srv.id}
                  ref={(el) => {
                    plateRefs.current[idx] = el;
                  }}
                  type="button"
                  className="mg-plate"
                  onClick={() => setActiveId(srv.id)}
                >
                  <img src={imgUrl(srv.image)} alt={srv.title} />
                  <div className="mg-plate-shade" aria-hidden="true" />
                  <div className="mg-spec" aria-hidden="true" />

                  <div className="mg-plate-body">
                    <div className="mg-plate-top">
                      <span className="mg-pill">{srv.number} &middot; Protocol</span>
                      <span className="mg-focus-chip">Focus &rarr;</span>
                    </div>

                    <div>
                      <h2>{srv.title}</h2>
                      <p>{srv.summary}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </motion.section>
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
                ref={spotVisualRef}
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
