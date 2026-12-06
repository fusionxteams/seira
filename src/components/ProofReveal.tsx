import { useEffect, useRef, useState } from 'react';
import type { SyntheticEvent } from 'react';
import { MoveHorizontal } from 'lucide-react';
import type { RevealMode } from '../data/siteData';

export interface ProofRevealProps {
  beforeSrc?: string;
  afterSrc: string;
  alt: string;
  mode?: RevealMode;
  beforeLabel?: string;
  afterLabel?: string;
  aspectRatio?: number;
  objectPosition?: string;
  interactive?: boolean;
  autoPlay?: boolean;
  compact?: boolean;
  className?: string;
}

const resolveAsset = (path: string) => {
  const base = import.meta.env.BASE_URL;
  return path.startsWith(base) ? path : `${base}${path.replace(/^\//, '')}`;
};

/**
 * Displays clinical results as clean full-bleed single photos with either
 * an interactive Before/After curtain slider (aligned pairs) or a smooth
 * crossfade + horizontal slide reveal (multi-angle transformations).
 */
export function ProofReveal({
  beforeSrc,
  afterSrc,
  alt,
  mode = 'fade',
  beforeLabel = 'Before',
  afterLabel = 'After',
  aspectRatio,
  objectPosition = '50% 6%',
  interactive = true,
  autoPlay = true,
  compact = false,
  className = '',
}: ProofRevealProps) {
  const hasPair = Boolean(beforeSrc && beforeSrc !== afterSrc);
  const sourceKey = `${beforeSrc ?? ''}|${afterSrc}|${mode}`;

  const [loadedMeta, setLoadedMeta] = useState<{ src: string; ratio: number } | null>(null);
  const [sliderState, setSliderState] = useState<{ key: string; val: number }>({
    key: sourceKey,
    val: 52,
  });
  const [fadeState, setFadeState] = useState<{ key: string; side: 'before' | 'after' }>({
    key: sourceKey,
    side: 'after',
  });
  const [interactedKey, setInteractedKey] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const naturalRatio =
    aspectRatio ?? (loadedMeta?.src === afterSrc ? loadedMeta.ratio : undefined);
  const split = sliderState.key === sourceKey ? sliderState.val : 52;
  const showing = fadeState.key === sourceKey ? fadeState.side : 'after';
  const userInteracted = interactedKey === sourceKey;

  const setSplit = (next: number | ((prev: number) => number)) => {
    setSliderState((prev) => {
      const current = prev.key === sourceKey ? prev.val : 52;
      const val = typeof next === 'function' ? next(current) : next;
      return { key: sourceKey, val };
    });
  };

  const setShowing = (next: 'before' | 'after' | ((prev: 'before' | 'after') => 'before' | 'after')) => {
    setFadeState((prev) => {
      const current = prev.key === sourceKey ? prev.side : 'after';
      const side = typeof next === 'function' ? next(current) : next;
      return { key: sourceKey, side };
    });
  };

  const markInteracted = () => setInteractedKey(sourceKey);

  const effectiveRatio = naturalRatio;
  // Wide macros (>1.85) or full-body vertical portraits (<0.86) render inside a
  // proportional inner stage so anatomy is never cropped edge-out.
  const isUnusualRatio = Boolean(effectiveRatio && (effectiveRatio > 1.85 || effectiveRatio < 0.72));

  // Subtle initial sweep for slider mode so visitors see the wipe motion once
  useEffect(() => {
    if (!hasPair || mode !== 'slider' || !autoPlay || userInteracted) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let raf = 0;
    const start = performance.now();
    const duration = 1550;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      // Smooth wave: 74% -> 34% -> 52%
      const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const val =
        ease < 0.5
          ? 74 - (ease / 0.5) * 40
          : 34 + ((ease - 0.5) / 0.5) * 18;
      setSliderState({ key: sourceKey, val });
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    const timer = window.setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, 220);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [hasPair, mode, autoPlay, userInteracted, sourceKey]);

  // Smooth auto-alternating fade + slide cadence for multi-angle transformations
  useEffect(() => {
    if (!hasPair || mode !== 'fade' || !autoPlay || paused || userInteracted) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const timeout = window.setTimeout(
      () => {
        setFadeState((prev) => {
          const current = prev.key === sourceKey ? prev.side : 'after';
          return { key: sourceKey, side: current === 'after' ? 'before' : 'after' };
        });
      },
      showing === 'after' ? 2800 : 2200
    );

    return () => window.clearTimeout(timeout);
  }, [hasPair, mode, autoPlay, paused, userInteracted, showing, sourceKey]);

  const afterUrl = resolveAsset(afterSrc);
  const beforeUrl = beforeSrc ? resolveAsset(beforeSrc) : undefined;

  const updateSplitFromClientX = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
    setSplit(Math.min(96, Math.max(4, pct)));
  };

  const handleAfterLoad = (e: SyntheticEvent<HTMLImageElement>) => {
    if (aspectRatio) return;
    const img = e.currentTarget;
    if (img.naturalHeight > 0) {
      setLoadedMeta({ src: afterSrc, ratio: img.naturalWidth / img.naturalHeight });
    }
  };

  const clamped = Math.min(96, Math.max(4, split));
  const isAfter = showing === 'after';

  const renderMediaCanvas = () => {
    if (!hasPair || !beforeUrl) {
      return (
        <img
          src={afterUrl}
          alt={alt}
          draggable={false}
          onLoad={handleAfterLoad}
          className="h-full w-full select-none object-cover"
          style={{ objectPosition }}
        />
      );
    }

    if (mode === 'slider') {
      return (
        <div
          ref={stageRef}
          className={`relative h-full w-full select-none overflow-hidden ${
            interactive ? 'cursor-ew-resize touch-pan-y' : ''
          }`}
          onPointerDown={(e) => {
            if (!interactive) return;
            e.stopPropagation();
            draggingRef.current = true;
            markInteracted();
            e.currentTarget.setPointerCapture(e.pointerId);
            updateSplitFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!interactive || !draggingRef.current) return;
            e.stopPropagation();
            updateSplitFromClientX(e.clientX);
          }}
          onPointerUp={(e) => {
            if (!draggingRef.current) return;
            e.stopPropagation();
            draggingRef.current = false;
          }}
          onPointerCancel={() => {
            draggingRef.current = false;
          }}
          onClick={(e) => {
            if (interactive) e.stopPropagation();
          }}
        >
          <img
            src={afterUrl}
            alt={`${alt} — ${afterLabel}`}
            draggable={false}
            onLoad={handleAfterLoad}
            className="h-full w-full object-cover"
            style={{ objectPosition }}
          />

          <img
            src={beforeUrl}
            alt={`${alt} — ${beforeLabel}`}
            draggable={false}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            style={{
              objectPosition,
              clipPath: `inset(0 ${(100 - clamped).toFixed(2)}% 0 0)`,
            }}
          />

          <div
            className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-[#D4A64A] shadow-[0_0_14px_rgba(24,21,18,0.5)]"
            style={{ left: `${clamped.toFixed(2)}%` }}
          />

          {interactive && (
            <button
              type="button"
              role="slider"
              aria-label={`Compare ${beforeLabel} and ${afterLabel}`}
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={Math.round(clamped)}
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  markInteracted();
                  setSplit((s) => Math.max(4, s - 6));
                } else if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  markInteracted();
                  setSplit((s) => Math.min(96, s + 6));
                }
              }}
              className="absolute top-1/2 z-20 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4A64A] bg-[#181512]/90 text-[#FAF7F2] shadow-lg transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A64A] sm:h-9 sm:w-9"
              style={{ left: `${clamped.toFixed(2)}%` }}
            >
              <MoveHorizontal className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.75} />
            </button>
          )}
        </div>
      );
    }

    return (
      <div className="relative h-full w-full select-none overflow-hidden">
        <img
          src={beforeUrl}
          alt={`${alt} — ${beforeLabel}`}
          draggable={false}
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isAfter ? 'translate-x-3 scale-[1.02] opacity-0' : 'translate-x-0 scale-100 opacity-100'
          }`}
          style={{ objectPosition }}
        />

        <img
          src={afterUrl}
          alt={`${alt} — ${afterLabel}`}
          draggable={false}
          onLoad={handleAfterLoad}
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isAfter ? 'translate-x-0 scale-100 opacity-100' : '-translate-x-3 scale-[1.02] opacity-0'
          }`}
          style={{ objectPosition }}
        />
      </div>
    );
  };

  // Overlay labels + compact non-wrapping controls placed on the outer frame
  const renderChrome = () => {
    if (!hasPair || !beforeUrl) return null;

    if (mode === 'slider') {
      return (
        <>
          <span
            className={`pointer-events-none absolute left-2.5 top-2.5 z-20 whitespace-nowrap rounded-full border border-white/25 bg-[#181512]/78 px-2.5 py-0.5 font-mono uppercase tracking-[0.12em] text-[#FAF7F2] backdrop-blur-md transition-opacity duration-200 ${
              compact ? 'text-[9px]' : 'text-[10px]'
            } ${!isUnusualRatio && clamped < 18 ? 'opacity-0' : 'opacity-100'}`}
          >
            {beforeLabel}
          </span>
          <span
            className={`pointer-events-none absolute right-2.5 top-2.5 z-20 whitespace-nowrap rounded-full border border-[#D4A64A]/45 bg-[#181512]/82 px-2.5 py-0.5 font-mono uppercase tracking-[0.12em] text-[#E4BA64] backdrop-blur-md transition-opacity duration-200 ${
              compact ? 'text-[9px]' : 'text-[10px]'
            } ${!isUnusualRatio && clamped > 82 ? 'opacity-0' : 'opacity-100'}`}
          >
            {afterLabel}
          </span>

          {interactive && !compact && (
            <div
              className="absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full border border-[#E5C158]/55 bg-[#141210]/95 p-1 shadow-[0_6px_20px_rgba(0,0,0,0.45)] backdrop-blur-md"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => {
                  markInteracted();
                  setSplit(92);
                }}
                className={`cursor-pointer whitespace-nowrap rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] transition sm:text-[11px] ${
                  clamped >= 78 ? 'bg-[#E5C158] text-[#141210]' : 'text-[#FAF7F2] hover:bg-white/15'
                }`}
              >
                Before
              </button>
              <button
                type="button"
                onClick={() => {
                  markInteracted();
                  setSplit(50);
                }}
                className={`cursor-pointer whitespace-nowrap rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] transition sm:text-[11px] ${
                  clamped > 22 && clamped < 78
                    ? 'bg-white/25 text-white'
                    : 'text-[#FAF7F2] hover:bg-white/15'
                }`}
              >
                Split
              </button>
              <button
                type="button"
                onClick={() => {
                  markInteracted();
                  setSplit(8);
                }}
                className={`cursor-pointer whitespace-nowrap rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] transition sm:text-[11px] ${
                  clamped <= 22 ? 'bg-[#E5C158] text-[#141210]' : 'text-[#FAF7F2] hover:bg-white/15'
                }`}
              >
                After
              </button>
            </div>
          )}
        </>
      );
    }

    return (
      <>
        <span
          className={`pointer-events-none absolute left-2.5 top-2.5 z-20 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono uppercase tracking-[0.12em] backdrop-blur-md transition-colors duration-300 ${
            compact ? 'text-[9px]' : 'text-[10px]'
          } ${
            isAfter
              ? 'border-[#D4A64A]/50 bg-[#181512]/82 text-[#E4BA64]'
              : 'border-white/25 bg-[#181512]/78 text-[#FAF7F2]'
          }`}
        >
          {isAfter ? afterLabel : beforeLabel}
        </span>

        <div
          className={`absolute z-30 flex items-center gap-1 whitespace-nowrap rounded-full border border-[#E5C158]/55 bg-[#141210]/95 p-1 shadow-[0_6px_20px_rgba(0,0,0,0.45)] backdrop-blur-md ${
            compact ? 'bottom-2.5 right-2.5' : 'bottom-3 left-1/2 -translate-x-1/2'
          }`}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => {
              markInteracted();
              setShowing('before');
            }}
            className={`cursor-pointer whitespace-nowrap rounded-full font-semibold uppercase tracking-[0.12em] transition ${
              compact ? 'px-2.5 py-1 text-[10px]' : 'px-3.5 py-1 text-[10px] sm:text-[11px]'
            } ${!isAfter ? 'bg-[#FAF7F2] text-[#141210]' : 'text-[#FAF7F2] hover:bg-white/15'}`}
          >
            Before
          </button>
          <button
            type="button"
            onClick={() => {
              markInteracted();
              setShowing('after');
            }}
            className={`cursor-pointer whitespace-nowrap rounded-full font-semibold uppercase tracking-[0.12em] transition ${
              compact ? 'px-2.5 py-1 text-[10px]' : 'px-3.5 py-1 text-[10px] sm:text-[11px]'
            } ${isAfter ? 'bg-[#E5C158] text-[#141210]' : 'text-[#FAF7F2] hover:bg-white/15'}`}
          >
            After
          </button>
        </div>
      </>
    );
  };

  if (isUnusualRatio && effectiveRatio) {
    const isWide = effectiveRatio > 1.6;
    const isCompactSingle = !hasPair;
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#181512] ${className}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <img
          src={afterUrl}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-2xl"
        />
        <div
          className="relative z-10 overflow-hidden rounded-xl border border-white/20 shadow-[0_14px_40px_rgba(0,0,0,0.28)]"
          style={{
            aspectRatio: String(effectiveRatio),
            width: isWide ? (isCompactSingle ? '92%' : '94%') : 'auto',
            height: isWide ? 'auto' : isCompactSingle ? '92%' : '78%',
            maxWidth: '94%',
            maxHeight: isCompactSingle ? '92%' : isWide ? '64%' : '82%',
          }}
        >
          {renderMediaCanvas()}
        </div>
        {renderChrome()}
      </div>
    );
  }

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#181512] ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {renderMediaCanvas()}
      {renderChrome()}
    </div>
  );
}
