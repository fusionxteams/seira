import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Calendar, Check, Sparkles } from 'lucide-react';
import { LiquidTabs } from '@/components/liquid-tabs';
import { ProofReveal } from '@/components/ProofReveal';
import {
  AcupunctureIcon,
  AntiAgingIcon,
  CosmeticSurgeryIcon,
  CounsellingIcon,
  GeneralPhysicianIcon,
  HairTransplantIcon,
  LaserTreatmentIcon,
  ObesityContourIcon,
  PhysiotherapyIcon,
  ReflexologyIcon,
  SemiPermanentMakeupIcon,
  SkinTreatmentIcon,
  type TreatmentIconProps,
} from '@/components/TreatmentIcons';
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

const SERVICE_ICONS: Record<string, ComponentType<TreatmentIconProps>> = {
  'hair-treatments': HairTransplantIcon,
  'cosmetic-surgery': CosmeticSurgeryIcon,
  'anti-aging-solutions': AntiAgingIcon,
  'semi-permanent-makeup': SemiPermanentMakeupIcon,
  'skin-treatments': SkinTreatmentIcon,
  'laser-treatments': LaserTreatmentIcon,
  'obesity-treatment': ObesityContourIcon,
  acupuncture: AcupunctureIcon,
  counselling: CounsellingIcon,
  physiotherapy: PhysiotherapyIcon,
  'general-physician': GeneralPhysicianIcon,
  reflexology: ReflexologyIcon,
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
  const [selectedId, setSelectedId] = useState<string>(SERVICES[0].id);
  const [proofIdx, setProofIdx] = useState<number>(0);

  useEffect(() => {
    const id = hash.replace(/^#/, '');
    if (!id) return;
    const match = SERVICES.find((s) => s.id === id);
    if (match) {
      setGroup(getCategoryOf(match.id));
      setSelectedId(match.id);
      setProofIdx(0);
    }
  }, [hash]);

  const fluxCanvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });

  // Flowing silk-gold contour ribbons backdrop
  useEffect(() => {
    const canvas = fluxCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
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
  }, []);

  const visibleServices: ServiceItem[] = useMemo(() => {
    if (group === 'all') return SERVICES;
    return SERVICES.filter((s) => GROUP_IDS[group].includes(s.id));
  }, [group]);

  const currentIdx = Math.max(
    0,
    visibleServices.findIndex((s) => s.id === selectedId),
  );
  const currentService = visibleServices[currentIdx] ?? visibleServices[0] ?? SERVICES[0];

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

  const selectService = (serviceId: string) => {
    setSelectedId(serviceId);
    setProofIdx(0);
  };

  const handleGroupChange = (next: GroupKey) => {
    setGroup(next);
    setProofIdx(0);
    if (next !== 'all') {
      const firstId = GROUP_IDS[next][0];
      if (firstId) setSelectedId(firstId);
    }
  };

  const stepService = (dir: 1 | -1) => {
    if (visibleServices.length <= 1) return;
    const nextIdx = (currentIdx + dir + visibleServices.length) % visibleServices.length;
    setSelectedId(visibleServices[nextIdx].id);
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
          <span className="mg-eyebrow">12 Clinical Disciplines &middot; Verified Results</span>
          <h1 className="mg-title">Aesthetic &amp; Holistic Care, Designed Around You</h1>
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

      <main className="mg-shell">
        {/* Top Wide Showcase: Unobstructed Before/After Proof + Full Clinical Details */}
        <AnimatePresence mode="wait">
          <motion.section
            key={currentService.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="mg-stage"
            aria-label={`${currentService.title} showcase`}
          >
            {/* Left: Interactive Before / After Reveal */}
            <div className="mg-stage-media-col">
              <div className="mg-stage-media">
                <ProofReveal
                  key={activeProof.id}
                  beforeSrc={activeProof.beforeImage}
                  afterSrc={activeProof.afterImage}
                  alt={`${currentService.title} — ${activeProof.title}`}
                  mode={activeProof.revealMode}
                  beforeLabel={activeProof.beforeLabel}
                  afterLabel={activeProof.afterLabel}
                  aspectRatio={1}
                  interactive
                  autoPlay
                />
              </div>

              <div className="mg-stage-proofbar">
                <div className="min-w-0">
                  <span className="mg-stage-proofkicker">
                    {activeProofs.length > 1
                      ? `Case ${String(safeProofIdx + 1).padStart(2, '0')} / ${String(activeProofs.length).padStart(2, '0')}`
                      : 'Verified Result'}{' '}
                    &middot;{' '}
                    {activeProof.revealMode === 'slider' ? 'Drag Slider' : 'Before / After'}
                  </span>
                  <p className="mg-stage-prooftitle">{activeProof.title}</p>
                </div>

                {activeProofs.length > 1 && (
                  <div className="flex shrink-0 items-center gap-1.5">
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

            {/* Right: Full Treatment Details & Booking */}
            <div className="mg-stage-body">
              <div className="mg-stage-meta">
                <span className="mg-stage-kicker">
                  {currentService.number} &middot; {GROUP_LABELS[getCategoryOf(currentService.id)]}
                </span>

                {visibleServices.length > 1 && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Previous treatment"
                      className="mg-step-btn"
                      onClick={() => stepService(-1)}
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next treatment"
                      className="mg-step-btn"
                      onClick={() => stepService(1)}
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>

              <h2 className="mg-stage-title">{currentService.title}</h2>
              <p className="mg-stage-summary">{currentService.summary}</p>
              <p className="mg-stage-details">{currentService.details}</p>

              <ul className="mg-stage-tags">
                {currentService.focusAreas.map((area) => (
                  <li key={area}>
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#b8862d]" />
                    {area}
                  </li>
                ))}
              </ul>

              <div className="mg-stage-actions">
                <button
                  type="button"
                  className="mg-book-btn"
                  onClick={() => onOpenBooking(currentService.title)}
                >
                  <Calendar className="h-4 w-4" />
                  Book {currentService.title}
                </button>
              </div>
            </div>
          </motion.section>
        </AnimatePresence>

        {/* Bottom Dock: All 12 Accessible Service Cards */}
        <section className="mg-dock" aria-label="All clinical services">
          {visibleServices.map((srv) => {
            const Icon = SERVICE_ICONS[srv.id] ?? Sparkles;
            const isSelected = currentService.id === srv.id;
            return (
              <button
                key={srv.id}
                type="button"
                aria-pressed={isSelected}
                className={`mg-dock-card${isSelected ? ' is-active' : ''}`}
                onMouseEnter={() => selectService(srv.id)}
                onFocus={() => selectService(srv.id)}
                onClick={() => selectService(srv.id)}
              >
                <span className="mg-dock-icon">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="min-w-0 text-left">
                  <span className="mg-dock-num">{srv.number}</span>
                  <span className="mg-dock-name">{srv.title}</span>
                </span>
              </button>
            );
          })}
        </section>
      </main>
    </div>
  );
}
