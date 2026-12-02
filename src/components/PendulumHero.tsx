import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { createPendulum, type Pendulum, type PendulumOptions } from '@/lib/pendulum/engine';
import '@/lib/pendulum/pendulum.css';

type Props = PendulumOptions & {
  font?: string;
  tracking?: string;
  className?: string;
  onSelectTopic?: (topic: string) => void;
  children?: ReactNode;
};

const text = (q: PendulumOptions['questions'][number]) =>
  typeof q === 'string' ? q : q.text;

export function PendulumHero({
  font,
  tracking,
  className,
  onSelectTopic,
  children,
  ...options
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const engine = useRef<Pendulum | null>(null);
  const [first] = useState(options);
  const latest = useRef(options);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;
    const raf = requestAnimationFrame(() => {
      if (cancelled) return;
      const p = createPendulum(el, latest.current);
      engine.current = p;
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      engine.current?.destroy();
      engine.current = null;
    };
  }, []);

  const key = JSON.stringify(options);
  useEffect(() => {
    latest.current = options;
    engine.current?.update(options);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return (
    <section
      ref={ref}
      className={`pd${first.uppercase ? ' pd-upper' : ''}${first.wipe ? ' pd-wipe-on' : ''}${
        className ? ` ${className}` : ''
      }`}
      style={
        {
          ...(first.colors?.bg ? { '--pd-bg': first.colors.bg } : {}),
          ...(first.colors?.bg2 ? { '--pd-bg2': first.colors.bg2 } : {}),
          ...(first.colors?.ink ? { '--pd-ink': first.colors.ink } : {}),
          ...(first.colors?.paper ? { '--pd-paper': first.colors.paper } : {}),
          ...(first.colors?.tile ? { '--pd-tile': first.colors.tile } : {}),
          ...(font ? { '--pd-font': font } : {}),
          ...(tracking ? { '--pd-track': tracking } : {}),
        } as CSSProperties
      }
    >
      <div className="pd-wipe" aria-hidden="true" />
      <div className="pd-glow" aria-hidden="true" />
      <h1 className="pd-sr" data-sr>
        {`${first.questions.map(text).join(' ')} ${first.answer}`}
      </h1>
      <div className="pd-lines" aria-hidden="true">
        <p className="pd-line pd-q">
          <span data-q>{text(first.questions[0] ?? 'Dull skin tone?')}</span>
        </p>
        <p className="pd-line pd-a">
          <span data-a>{first.answer}</span>
        </p>
      </div>
      <a
        className="pd-hit"
        href={first.answerLink || '#'}
        aria-label={first.answer}
        onClick={(e) => {
          if (onSelectTopic) {
            e.preventDefault();
            const href = e.currentTarget.getAttribute('href') || '';
            onSelectTopic(href);
          }
        }}
      />
      <div className="pd-shadow" aria-hidden="true" />
      <svg className="pd-cord" aria-hidden="true">
        <line />
        <circle r="3.4" />
      </svg>
      <canvas className="pd-gl" aria-hidden="true" />
      <span className="pd-grab" aria-hidden="true" />
      {children ? <div className="pd-foot">{children}</div> : null}
    </section>
  );
}
