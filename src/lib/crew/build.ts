import gsap from 'gsap';

type Pt = { x: number; y: number };
type Box = Pt & { w: number; h: number };

const rnd = (i: number, k = 1) => (((Math.sin(i * 91.7 + k * 13.1) * 43758.5453) % 1) + 1) % 1;

export function partsOf(root: HTMLElement) {
  return [...root.querySelectorAll<HTMLElement>('[data-b]')]
    .filter((p) => p.closest('[data-scene]') === root)
    .map((p, i) => ({ p, o: p.dataset.o ? +p.dataset.o : 1000 + i }))
    .sort((a, b) => a.o - b.o)
    .map((x) => x.p);
}

export function prepare(root: HTMLElement) {
  partsOf(root).forEach((p) => {
    const k = p.dataset.b;
    if (k === 'type') gsap.set(p.querySelectorAll('.ch'), { opacity: 0, y: 8 });
    else if (k === 'reveal') gsap.set(p, { opacity: 0, y: 20 });
    else if (k === 'scan') gsap.set(p, { opacity: 0, y: 12 });
    else if (k === 'stroke') gsap.set(p, { opacity: 0, x: -12 });
    else if (k === 'line') gsap.set(p, { scaleX: 0, transformOrigin: '0 50%' });
    else gsap.set(p, { opacity: 0, y: 14 });
  });
}

const AGENT = (i: number) =>
  `<span class="ripple"></span><svg viewBox="0 0 24 24" width="16" height="16"><path d="M4 2.5l15 8.2-6.6 1.6-3.1 6.9z"/></svg>${
    i % 2 === 0 ? `<span class="tag">agent·${String(i + 1).padStart(2, '0')}</span>` : ''
  }`;

type Opts = {
  agents?: HTMLElement[];
  count?: number;
  cluster?: boolean;
  status?: HTMLElement | null;
  label?: string;
  layers?: number;
  every?: number;
  fillEvery?: number;
  onDone?: () => void;
};

export function buildScene(root: HTMLElement, o: Opts = {}) {
  const R = root.getBoundingClientRect();
  const W = R.width;
  const H = R.height;
  const box = (e: Element): Box => {
    const r = e.getBoundingClientRect();
    return { x: r.left - R.left, y: r.top - R.top, w: r.width, h: r.height };
  };
  const parts = partsOf(root);
  const boxes = parts.map(box);
  const chars = new Map(
    parts.map((p) => [p, [...p.querySelectorAll<HTMLElement>('.ch')].map((c) => ({ c, b: box(c) }))]),
  );

  const layer = document.createElement('div');
  layer.className = 'crew-bp bp-made';
  root.appendChild(layer);
  const make = (cls: string, html = '') => {
    const d = document.createElement('div');
    d.className = cls;
    d.innerHTML = html;
    layer.appendChild(d);
    return d;
  };
  const agents =
    o.agents ??
    Array.from({ length: o.count ?? 10 }, (_, i) =>
      make(`crew-agent${i % 3 === 2 ? ' inv' : ''}`, AGENT(i)),
    );
  const N = agents.length;

  const uniq = (a: number[]) =>
    a
      .map(Math.round)
      .sort((x, y) => x - y)
      .filter((v, i, s) => !i || v - s[i - 1] > 24);
  const ys = uniq(boxes.flatMap((b) => [b.y, b.y + b.h])).filter((y) => y > 8 && y < H - 8).slice(0, 10);
  const xs = uniq(boxes.flatMap((b) => [b.x, b.x + b.w])).filter((x) => x > 8 && x < W - 8).slice(0, 9);
  const hLines = ys.map((y) => {
    const l = make('crew-guide h');
    gsap.set(l, { y, width: W, scaleX: 0, transformOrigin: '0 50%' });
    return l;
  });
  const vLines = xs.map((x) => {
    const l = make('crew-guide v');
    gsap.set(l, { x, height: H, scaleY: 0, transformOrigin: '50% 0' });
    return l;
  });
  const crosses = xs
    .flatMap((x, i) => ys.filter((_, j) => (i + j) % 3 === 0).map((y) => ({ x, y })))
    .slice(0, 14)
    .map(({ x, y }) => {
      const c = make('crew-cross', '+');
      gsap.set(c, { x, y, opacity: 0, scale: 0.4 });
      return c;
    });
  const skel = parts.map((p, i) => {
    const b = boxes[i];
    const s = make('crew-sk', `<span>${p.dataset.label || p.dataset.b} · ${Math.round(b.w)}×${Math.round(b.h)}</span>`);
    gsap.set(s, { x: b.x, y: b.y, width: b.w, height: b.h, opacity: 0 });
    return s;
  });
  const scan = make('crew-scanline');
  gsap.set(scan, { opacity: 0 });

  const edge = (i: number): Pt => {
    const a = rnd(i) * Math.PI * 2;
    return {
      x: W / 2 + Math.cos(a) * W * 0.75,
      y: Math.min(H, innerHeight) / 2 + Math.sin(a) * Math.min(H, innerHeight) * 0.85,
    };
  };
  agents.forEach((a, i) => gsap.set(a, { ...edge(i), opacity: 1 }));

  const tl = gsap.timeline({
    onComplete: () => {
      layer.remove();
      o.onDone?.();
    },
  });
  const move = (i: number, p: Pt, t: number, d = 0.55, ease = 'power3.inOut') => {
    tl.to(agents[i], { x: p.x, duration: d, ease: 'power2.inOut' }, t);
    tl.to(agents[i], { y: p.y, duration: d, ease }, t);
  };
  const click = (i: number, t: number) => {
    const r = agents[i].querySelector('.ripple');
    if (r) tl.fromTo(r, { scale: 0.2, opacity: 0.6 }, { scale: 1, opacity: 0, duration: 0.5, ease: 'power2.out' }, t);
  };

  const st = o.status;
  const stText = st?.querySelector<HTMLElement>('.st-text');
  const stBar = st?.querySelector<HTMLElement>('.crew-st-bar b');
  const layers = o.layers ?? parts.length * 7;
  const say = (s: string) => {
    if (stText) stText.textContent = s;
  };

  let T2 = 0.15;
  if (st) {
    tl.call(
      () => {
        st.classList.remove('ok');
        say(o.cluster ? 'Scanning clinic dossier…' : `Building ${o.label ?? ''} · 0/${layers} layers`);
      },
      undefined,
      0,
    );
    tl.fromTo(st, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }, 0);
  }
  if (o.cluster) {
    agents.forEach((_, i) =>
      move(
        i,
        { x: W / 2 + (rnd(i, 2) - 0.5) * 150, y: H * 0.46 + (rnd(i, 3) - 0.5) * 110 },
        rnd(i, 4) * 0.12,
        0.42,
        'power3.out',
      ),
    );
    T2 = 0.48;
  }
  const every = o.every ?? 0.025;
  const fillEvery = o.fillEvery ?? 0.055;
  const T3 = T2 + 0.35 + Math.min(parts.length, 14) * every;

  const counter = { v: 0 };
  let lastCount = -1;
  if (st) {
    tl.to(
      counter,
      {
        v: layers,
        duration: T3 - T2 + parts.length * fillEvery + 0.5,
        ease: 'power1.inOut',
        onUpdate: () => {
          const rounded = Math.round(counter.v);
          if (rounded !== lastCount) {
            lastCount = rounded;
            say(`${o.cluster ? `${N} agents` : `Building ${o.label ?? ''}`} · ${rounded}/${layers} layers`);
          }
          if (stBar) stBar.style.transform = `scaleX(${counter.v / layers})`;
        },
      },
      T2,
    );
  }
  tl.to(hLines, { scaleX: 1, duration: 0.42, stagger: 0.025, ease: 'power3.inOut' }, T2);
  tl.to(vLines, { scaleY: 1, duration: 0.42, stagger: 0.025, ease: 'power3.inOut' }, T2 + 0.05);
  tl.to(crosses, { opacity: 1, scale: 1, duration: 0.22, stagger: 0.015, ease: 'back.out(3)' }, T2 + 0.22);
  parts.forEach((_, i) => {
    const a = i % N;
    const b = boxes[i];
    const t = T2 + i * every;
    move(a, { x: b.x, y: b.y }, t, 0.28);
    tl.fromTo(
      skel[i],
      { opacity: 0, scale: 0.94 },
      { opacity: 1, scale: 1, duration: 0.24, ease: 'power2.out' },
      t + 0.28,
    );
    move(a, { x: b.x + b.w, y: b.y + b.h }, t + 0.28, 0.24, 'power2.inOut');
  });
  for (let i = parts.length; i < N && crosses.length; i++) {
    const c = crosses[i % crosses.length];
    move(i, { x: +gsap.getProperty(c, 'x') + 6, y: +gsap.getProperty(c, 'y') + 6 }, T2 + 0.2 + (i - parts.length) * 0.04, 0.6);
  }

  parts.forEach((p, i) => {
    const a = (i + Math.ceil(N / 2)) % N;
    const b = boxes[i];
    const t = T3 + i * fillEvery;
    const k = p.dataset.b;
    if (k === 'type') {
      const cs = chars.get(p) ?? [];
      if (!cs.length) return;
      const step = Math.min(0.022, 0.32 / cs.length);
      const first = cs[0].b;
      const last = cs[cs.length - 1].b;
      move(a, { x: first.x, y: first.y + first.h * 0.8 }, Math.max(0, t - 0.25), 0.25);
      tl.to(
        cs.map((item) => item.c),
        { opacity: 1, y: 0, duration: 0.16, stagger: step, ease: 'power2.out' },
        t,
      );
      move(a, { x: last.x + last.w + 2, y: last.y + last.h * 0.8 }, t, Math.max(0.2, cs.length * step), 'none');
      tl.to(skel[i], { opacity: 0, duration: 0.22 }, t + cs.length * step);
    } else if (k === 'reveal') {
      move(a, { x: b.x, y: b.y + b.h * 0.5 }, Math.max(0, t - 0.25), 0.25);
      tl.to(
        p,
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', clearProps: 'transform' },
        t,
      );
      move(a, { x: b.x + b.w * 0.7, y: b.y + b.h * 0.5 }, t, 0.45, 'power2.out');
      tl.to(skel[i], { opacity: 0, duration: 0.22 }, t + 0.2);
    } else if (k === 'scan') {
      move(a, { x: b.x + b.w / 2, y: b.y }, Math.max(0, t - 0.4), 0.4);
      tl.set(scan, { x: b.x - b.w * 0.04, y: b.y, width: b.w * 1.08, opacity: 1 }, t);
      tl.to(p, { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out', clearProps: 'transform' }, t);
      tl.to(scan, { y: b.y + b.h, duration: 0.85, ease: 'power2.inOut' }, t);
      move(a, { x: b.x + b.w / 2, y: b.y + b.h * 0.92 }, t, 0.85, 'power2.inOut');
      tl.to(scan, { opacity: 0, duration: 0.25 }, t + 0.85);
      tl.to(skel[i], { opacity: 0, duration: 0.35 }, t + 0.55);
    } else if (k === 'stroke') {
      move(a, { x: b.x, y: b.y + b.h / 2 }, Math.max(0, t - 0.4), 0.4);
      tl.to(p, { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'power2.inOut' }, t);
      move(a, { x: b.x + b.w, y: b.y + b.h / 2 }, t, 1.1, 'power2.inOut');
      tl.to(skel[i], { opacity: 0, duration: 0.4 }, t + 0.8);
    } else if (k === 'count') {
      const n = p.matches('[data-n]') ? p : p.querySelector<HTMLElement>('[data-n]')!;
      const to = +(n.dataset.n || 0);
      const c = { v: 0 };
      move(a, { x: b.x + b.w, y: b.y + b.h * 0.4 }, Math.max(0, t - 0.4), 0.4);
      click(a, t);
      tl.to(p, { opacity: 1, duration: 0.3 }, t);
      tl.to(
        c,
        {
          v: to,
          duration: 0.9,
          ease: 'power2.out',
          onUpdate: () => {
            const v = Math.round(c.v);
            n.textContent =
              (n.dataset.pad ? String(v).padStart(+n.dataset.pad || 2, '0') : String(v)) + (n.dataset.suffix || '');
          },
        },
        t,
      );
      tl.to(skel[i], { opacity: 0, duration: 0.3 }, t + 0.3);
    } else if (k === 'line') {
      move(a, { x: b.x, y: b.y }, Math.max(0, t - 0.4), 0.4);
      tl.to(p, { scaleX: 1, duration: 0.6, ease: 'power3.inOut' }, t);
      move(a, { x: b.x + b.w, y: b.y }, t, 0.6, 'power2.inOut');
      tl.to(skel[i], { opacity: 0, duration: 0.3 }, t + 0.3);
    } else {
      move(a, { x: b.x + b.w / 2, y: b.y + b.h / 2 }, Math.max(0, t - 0.4), 0.4);
      click(a, t);
      tl.fromTo(p, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', clearProps: 'transform' }, t);
      tl.to(skel[i], { opacity: 0, duration: 0.3 }, t + 0.2);
    }
  });

  const T4 = T3 + parts.length * fillEvery + 0.35;
  tl.to([...hLines, ...vLines], { opacity: 0, duration: 0.5, stagger: 0.015 }, T4);
  tl.to(crosses, { opacity: 0, scale: 0.4, duration: 0.3, stagger: 0.012 }, T4);
  agents.forEach((_, i) => move(i, edge(i + 7), T4 + 0.05 + rnd(i, 5) * 0.25, 0.7, 'power2.in'));
  if (st) {
    tl.call(
      () => {
        say(o.cluster ? `Built in ${(T4 + 0.3).toFixed(1)}s · ${layers} layers` : `Built ${o.label ?? ''} · ${layers} layers`);
        if (stBar) stBar.style.transform = 'scaleX(1)';
        st.classList.add('ok');
      },
      undefined,
      T4 + 0.15,
    );
    tl.to(st, { opacity: 0, y: 12, duration: 0.45 }, T4 + 1.3);
  }
  tl.to({}, { duration: 0.1 }, T4 + 1.4);
  return { tl, layer, T4 };
}
