import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import {
  ArrowUp, ArrowUpRight, Briefcase, Building, Check, Cloud, Copy, Database,
  GraduationCap, HeartPulse, Layers, LayoutDashboard, Mail, MapPin, Menu,
  MessageCircle, Monitor, Phone, Server, ShieldCheck, Sparkles, Stethoscope,
  Users, Wrench, X, ChevronDown, Code, Quote,
} from 'lucide-react';
import {
  profile, summary, values, experience, skillGroups, coreStack, projects, education,
} from './data/resume';

const ICONS = {
  Building, HeartPulse, Stethoscope, Layers, Monitor, Server, Database, Cloud,
  Wrench, ShieldCheck, LayoutDashboard, Users,
};

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

let lenis = null; // shared smooth-scroll instance

/* ======================= hooks ======================= */

function useSmoothScroll() {
  useEffect(() => {
    if (reducedMotion()) return undefined;
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true, anchors: { offset: -90 }, autoRaf: true });
    return () => { lenis?.destroy(); lenis = null; };
  }, []);
}

function useReveal(enabled) {
  useEffect(() => {
    if (!enabled) return undefined;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' },
    );
    const observe = () => document.querySelectorAll('.reveal:not(.in), .stagger:not(.in)').forEach((el) => io.observe(el));
    observe();
    // pick up elements added later (e.g. after filtering)
    const mo = new MutationObserver(observe);
    mo.observe(document.getElementById('root'), { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [enabled]);
}

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

function useTyping(words, start) {
  const [text, setText] = useState('');
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    if (!start) return undefined;
    const full = words[i % words.length];
    let delay = deleting ? 35 : 75;
    if (!deleting && text === full) delay = 1900;
    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === '') { setDeleting(false); setI((n) => n + 1); }
      else setText(full.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, words, start]);
  return text;
}

/**
 * One pointer handler for every hover effect on the page:
 *  - .glass-shine   light that follows the cursor
 *  - .btn-*         liquid bubble grows from the cursor position
 *  - [data-magnetic] element leans toward the cursor
 *  - .tilt          3D tilt
 */
function usePointerFX() {
  useEffect(() => {
    if (!finePointer() || reducedMotion()) return undefined;
    let magnet = null;
    let tilt = null;

    const reset = (el, props) => props.forEach((p) => el.style.removeProperty(p));

    const onMove = (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;

      const shine = t.closest('.glass-shine');
      if (shine) {
        const r = shine.getBoundingClientRect();
        shine.style.setProperty('--mx', `${e.clientX - r.left}px`);
        shine.style.setProperty('--my', `${e.clientY - r.top}px`);
      }

      const btn = t.closest('.btn-liquid, .btn-glass');
      if (btn) {
        const r = btn.getBoundingClientRect();
        btn.style.setProperty('--bx', `${e.clientX - r.left}px`);
        btn.style.setProperty('--by', `${e.clientY - r.top}px`);
      }

      const m = t.closest('[data-magnetic]');
      if (magnet && magnet !== m) reset(magnet, ['--tx', '--ty']);
      magnet = m;
      if (m) {
        const r = m.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        m.style.setProperty('--tx', `${x * 0.28}px`);
        m.style.setProperty('--ty', `${y * 0.38}px`);
      }

      const tl = t.closest('.tilt');
      if (tilt && tilt !== tl) reset(tilt, ['--rx', '--ry']);
      tilt = tl;
      if (tl) {
        const r = tl.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        tl.style.setProperty('--rx', `${(-py * 7).toFixed(2)}deg`);
        tl.style.setProperty('--ry', `${(px * 9).toFixed(2)}deg`);
      }
    };
    const onLeaveDoc = () => {
      if (magnet) reset(magnet, ['--tx', '--ty']);
      if (tilt) reset(tilt, ['--rx', '--ry']);
      magnet = null; tilt = null;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeaveDoc);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeaveDoc);
    };
  }, []);
}

/* ======================= global FX ======================= */

function Preloader({ done }) {
  return (
    <div className={`preloader ${done ? 'done' : ''}`} aria-hidden="true">
      <div className="text-center">
        <div className="preloader-text" data-text="SB">SB</div>
        <p className="mt-4 text-xs uppercase tracking-[0.4em] text-slate-400">Shahzadee Bano</p>
      </div>
    </div>
  );
}

function LiquidCursor() {
  const dot = useRef(null);
  const blob = useRef(null);
  useEffect(() => {
    if (!finePointer() || reducedMotion()) return undefined;
    let mx = -100, my = -100, bx = -100, by = -100, raf;
    const move = (e) => {
      mx = e.clientX; my = e.clientY;
      dot.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      blob.current.classList.remove('cursor-hidden');
    };
    const over = (e) => {
      const hit = e.target instanceof Element && e.target.closest('a, button, [data-cursor]');
      blob.current.classList.toggle('is-hover', !!hit);
    };
    const down = () => blob.current.classList.add('is-down');
    const up = () => blob.current.classList.remove('is-down');
    const out = () => blob.current.classList.add('cursor-hidden');
    const loop = () => {
      bx += (mx - bx) * 0.16;
      by += (my - by) * 0.16;
      const vx = mx - bx, vy = my - by;
      const speed = Math.min(Math.hypot(vx, vy) / 120, 0.45);
      const angle = Math.atan2(vy, vx) * (180 / Math.PI);
      // stretch the blob in the direction of travel — feels like a droplet
      blob.current.style.transform = `translate3d(${bx}px, ${by}px, 0) rotate(${angle}deg) scale(${1 + speed}, ${1 - speed * 0.6})`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerover', over, { passive: true });
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    document.addEventListener('pointerleave', out);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.removeEventListener('pointerleave', out);
    };
  }, []);
  return (
    <>
      <div ref={blob} className="cursor-blob cursor-hidden" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}

function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      ref.current.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <div ref={ref} className="scroll-progress" aria-hidden="true" />;
}

/* ======================= small pieces ======================= */

function LiquidButton({ variant = 'liquid', className = '', children, ...props }) {
  const cls = variant === 'liquid' ? 'btn-liquid' : 'glass btn-glass';
  return (
    <a data-magnetic className={`${cls} ${className}`} {...props}>
      <span className="liquid-fill" aria-hidden="true" />
      <span className="inline-flex items-center gap-2">{children}</span>
    </a>
  );
}

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="reveal mx-auto mb-14 max-w-2xl text-center">
      <span className="eyebrow"><Sparkles className="h-3.5 w-3.5" />{eyebrow}</span>
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
        <span className="line-mask"><span>{title}</span></span>
      </h2>
      {children && <p className="mt-4 text-base leading-relaxed text-[color:var(--muted)]">{children}</p>}
    </div>
  );
}

function CountUp({ to, suffix = '' }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reducedMotion()) { setN(to); return undefined; }
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const dur = 1400;
      const tick = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 4))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function CopyButton({ value, label }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(value).catch(() => {});
        setDone(true);
        setTimeout(() => setDone(false), 2000);
      }}
      className="rounded-full p-2 text-slate-300 transition duration-300 hover:scale-110 hover:bg-white/10 hover:text-white"
      aria-label={`Copy ${label}`}
      title={`Copy ${label}`}
    >
      {done ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
    </button>
  );
}

function Wave({ flip = false }) {
  const d = 'M0 40 C 240 80 480 0 720 40 S 1200 80 1440 40 S 1920 0 2160 40 S 2640 80 2880 40 V80 H0Z';
  return (
    <div className="wave" style={flip ? { transform: 'scaleY(-1)' } : undefined} aria-hidden="true">
      <svg className="w1" viewBox="0 0 2880 80" preserveAspectRatio="none">
        <defs>
          <linearGradient id="wave-stroke" x1="0" x2="1">
            <stop offset="0" stopColor="#a78bfa" stopOpacity="0.5" />
            <stop offset="0.5" stopColor="#f472b6" stopOpacity="0.5" />
            <stop offset="1" stopColor="#67e8f9" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <path d={d} fill="rgba(255,255,255,0.025)" stroke="url(#wave-stroke)" strokeWidth="1.5" />
      </svg>
      <svg className="w2" viewBox="0 0 2880 80" preserveAspectRatio="none" style={{ top: 14 }}>
        <path d={d} fill="rgba(167,139,250,0.035)" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
      </svg>
    </div>
  );
}

/* Gooey, wobbling liquid metaballs for the hero */
function LiquidBlob() {
  return (
    <div className="goo-wrap" data-cursor>
      <svg viewBox="0 0 400 400" aria-hidden="true">
        <defs>
          <linearGradient id="goo-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8b5cf6" />
            <stop offset="0.5" stopColor="#ec4899" />
            <stop offset="1" stopColor="#22d3ee" />
            <animateTransform attributeName="gradientTransform" type="rotate" values="0 .5 .5;360 .5 .5" dur="18s" repeatCount="indefinite" />
          </linearGradient>
          <radialGradient id="goo-shade" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity="0.35" />
          </radialGradient>
          <filter id="goo" x="-40%" y="-40%" width="180%" height="180%">
            <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="2" seed="4" result="noise">
              <animate attributeName="baseFrequency" dur="14s" values="0.009;0.016;0.009" repeatCount="indefinite" />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" xChannelSelector="R" yChannelSelector="G" result="wobble" />
            <feGaussianBlur in="wobble" stdDeviation="12" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10" />
          </filter>
        </defs>
        <g filter="url(#goo)">
          <circle className="goo-core" cx="200" cy="200" r="112" fill="url(#goo-fill)" />
          <circle className="goo-drop goo-a" cx="250" cy="170" r="46" fill="url(#goo-fill)" />
          <circle className="goo-drop goo-b" cx="160" cy="240" r="40" fill="url(#goo-fill)" />
          <circle className="goo-drop goo-c" cx="220" cy="250" r="30" fill="url(#goo-fill)" />
          <circle className="goo-drop goo-d" cx="170" cy="160" r="34" fill="url(#goo-fill)" />
          <circle className="goo-core" cx="200" cy="200" r="112" fill="url(#goo-shade)" />
        </g>
      </svg>
      <div className="goo-gloss" />
    </div>
  );
}

/* ======================= sections ======================= */

function Navbar() {
  const active = useScrollSpy(NAV.map((n) => n.id));
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const listRef = useRef(null);
  const [ind, setInd] = useState({ left: 0, width: 0, visible: false });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useLayoutEffect(() => {
    const measure = () => {
      const el = listRef.current?.querySelector(`[data-id="${active}"]`);
      if (!el) { setInd((s) => ({ ...s, visible: false })); return; }
      setInd({ left: el.offsetLeft, width: el.offsetWidth, visible: true });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [active]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav className={`glass mx-auto flex max-w-6xl items-center justify-between rounded-full px-3 py-2 transition-all duration-700 ${scrolled ? 'shadow-2xl !bg-[rgba(14,12,36,0.55)]' : ''}`}>
        <a href="#home" className="flex items-center gap-2.5 pl-1" data-magnetic>
          <span className="orb grid h-9 w-9 place-items-center text-sm font-extrabold text-white">SB</span>
          <span className="hidden text-sm font-bold tracking-tight text-white sm:block">{profile.name}</span>
        </a>

        <ul ref={listRef} className="relative hidden items-center gap-1 lg:flex">
          <span
            className="nav-indicator"
            style={{ left: ind.left, width: ind.width, opacity: ind.visible ? 1 : 0 }}
            aria-hidden="true"
          />
          {NAV.slice(1).map((n) => (
            <li key={n.id} className="relative">
              <a
                data-id={n.id}
                href={`#${n.id}`}
                className={`relative block rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 ${active === n.id ? 'text-white' : 'text-slate-300 hover:text-white'}`}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LiquidButton href={`mailto:${profile.email}`} className="hidden !px-5 !py-2.5 sm:inline-flex">
            Hire me <ArrowUpRight className="h-4 w-4" />
          </LiquidButton>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="rounded-full p-2.5 text-white transition hover:bg-white/10 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="menu-in glass mx-auto mt-3 max-w-6xl rounded-3xl !bg-[rgba(14,12,36,0.7)] p-3 lg:hidden">
          {NAV.map((n, i) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={() => setOpen(false)}
              style={{ animationDelay: `${i * 40}ms` }}
              className={`menu-in block rounded-2xl px-4 py-3 text-sm font-medium ${active === n.id ? 'bg-white/10 text-white' : 'text-slate-300'}`}
            >
              {n.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero({ ready }) {
  const typed = useTyping(profile.roles, ready);
  return (
    <section id="home" className="relative flex min-h-screen items-center pt-28 pb-16">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.25fr_1fr]">
        <div className="stagger">
          <span className="pill" style={{ '--i': 0 }}>
            <span className="pulse-dot h-2 w-2 rounded-full bg-emerald-400" />
            Senior MERN Stack Developer at SoftVolta
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl" style={{ '--i': 1 }}>
            <span className="line-mask" style={{ '--i': 1 }}><span>Hi, I&apos;m <span className="text-liquid">{profile.firstName}</span></span></span>
            <span className="line-mask" style={{ '--i': 2 }}><span className="text-white/90">Bano.</span></span>
          </h1>

          <p className="mt-5 h-8 font-mono text-lg text-pink-200 sm:text-xl" style={{ '--i': 2 }}>
            {typed}<span className="caret" />
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[color:var(--muted)] sm:text-lg" style={{ '--i': 3 }}>
            I build, maintain and support scalable web applications — from responsive React.js and
            Next.js interfaces to secure Node.js and Express.js APIs backed by MongoDB, deployed on AWS.
            <span className="text-white"> 4+ years</span> of full-stack experience, and I still care about every pixel and every query.
          </p>

          <div className="mt-8 flex flex-wrap gap-3" style={{ '--i': 4 }}>
            <LiquidButton href="#projects">View my work <ArrowUpRight className="h-4 w-4" /></LiquidButton>
            <LiquidButton href="#contact" variant="glass">Let&apos;s talk <MessageCircle className="h-4 w-4" /></LiquidButton>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300" style={{ '--i': 5 }}>
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-cyan-300" />{profile.location}</span>
            <a href={`mailto:${profile.email}`} className="flex items-center gap-2 transition hover:text-white"><Mail className="h-4 w-4 text-pink-300" />{profile.email}</a>
          </div>
        </div>

        <div className="reveal relative mx-auto w-full max-w-md" style={{ transitionDelay: '250ms' }}>
          <div className="mx-auto w-[92%]"><LiquidBlob /></div>

          <div className="float-a absolute -left-2 top-6 sm:-left-6">
            <div className="glass rounded-2xl px-4 py-3">
              <p className="text-[11px] uppercase tracking-widest text-slate-300">Experience</p>
              <p className="text-2xl font-extrabold text-white"><CountUp to={4} suffix="+ yrs" /></p>
            </div>
          </div>

          <div className="float-b absolute -right-2 top-1/2 sm:-right-4">
            <div className="glass rounded-2xl px-4 py-3">
              <p className="text-[11px] uppercase tracking-widest text-slate-300">Stack</p>
              <p className="text-lg font-bold text-white">MERN + Next.js</p>
            </div>
          </div>

          <div className="float-c absolute bottom-2 left-6">
            <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10"><Cloud className="h-5 w-5 text-cyan-200" /></span>
              <div>
                <p className="text-[11px] uppercase tracking-widest text-slate-300">Cloud</p>
                <p className="text-sm font-bold text-white">AWS · Docker</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-400 transition hover:text-white" aria-label="Scroll to about">
        <span className="grid h-10 w-6 justify-center rounded-full border border-white/25 pt-2">
          <span className="h-2 w-1 animate-bounce rounded-full bg-white/70" />
        </span>
      </a>
    </section>
  );
}

function StackMarquee() {
  const half = Math.ceil(coreStack.length / 2);
  const rows = [coreStack.slice(0, half), coreStack.slice(half)];
  return (
    <div className="space-y-3 py-6">
      {rows.map((row, r) => {
        const items = [...row, ...row, ...row, ...row];
        return (
          <div key={r} className="marquee overflow-hidden">
            <div className={`marquee-track gap-3 ${r === 1 ? 'reverse' : ''}`}>
              {items.map((t, i) => (
                <span key={i} className="glass whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium text-slate-200">
                  <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-400 to-pink-400 align-middle" />
                  {t}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function About() {
  const facts = [
    { k: 'Years building', v: <CountUp to={4} suffix="+" /> },
    { k: 'Companies', v: <CountUp to={2} /> },
    { k: 'Featured projects', v: <CountUp to={3} /> },
    { k: 'Based in', v: 'Islamabad' },
  ];
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="About me" title={<>A little about <span className="text-liquid">who I am</span></>}>
          The short version: I like turning messy business workflows into clean, reliable web apps.
        </SectionHeading>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="reveal">
            <div className="glass glass-shine h-full rounded-[2rem] p-7 sm:p-10">
              <Quote className="h-8 w-8 text-pink-300/70" />
              <h3 className="mt-4 text-xl font-bold text-white">Professional Summary</h3>
              <div className="stagger mt-4 space-y-4 text-[15px] leading-relaxed text-slate-300">
                {summary.map((p, i) => <p key={i} style={{ '--i': i }}>{p}</p>)}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="stagger grid grid-cols-2 gap-4">
              {facts.map((f, i) => (
                <div key={f.k} style={{ '--i': i }}>
                  <div className="tilt glass glass-shine h-full rounded-3xl p-5">
                    <p className="text-liquid text-3xl font-extrabold">{f.v}</p>
                    <p className="mt-1 text-xs uppercase tracking-widest text-slate-400">{f.k}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="reveal flex-1" style={{ transitionDelay: '200ms' }}>
              <div className="glass glass-shine h-full rounded-3xl p-6">
                <p className="text-sm font-semibold text-white">How I like to work</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Clean, reusable code. Close collaboration with QA, DevOps and business teams.
                  Performance and security treated as features — not afterthoughts.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="stagger mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => {
            const Icon = ICONS[v.icon];
            return (
              <div key={v.title} style={{ '--i': i }}>
                <div className="tilt glass glass-shine glass-lift group h-full rounded-3xl p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-violet-500/40 to-pink-500/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon className="h-5 w-5 text-white" />
                  </span>
                  <h4 className="mt-4 font-bold text-white">{v.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{v.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const [openIdx, setOpenIdx] = useState(0);
  const lineRef = useRef(null);

  // the gradient line fills up as you scroll through the timeline
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = lineRef.current;
      if (!el) return;
      const r = el.parentElement.getBoundingClientRect();
      const p = Math.min(Math.max((window.innerHeight * 0.65 - r.top) / r.height, 0), 1);
      el.style.setProperty('--p', p.toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading eyebrow="Work experience" title={<>Where I&apos;ve <span className="text-liquid">made an impact</span></>}>
          Two teams, one focus: shipping full-stack features that are scalable and easy to maintain.
        </SectionHeading>

        <div className="relative pl-8 sm:pl-12">
          <div className="absolute left-3 top-2 bottom-2 w-px bg-white/10 sm:left-5" />
          <div ref={lineRef} className="timeline-line timeline-fill absolute left-3 top-2 bottom-2 w-[2px] rounded-full sm:left-5" />
          {experience.map((job, idx) => {
            const expanded = openIdx === idx;
            return (
              <article key={job.company} className="reveal relative mb-8 last:mb-0">
                <span className="absolute -left-[26px] top-8 grid h-5 w-5 place-items-center rounded-full border border-white/30 bg-[color:var(--bg)] sm:-left-[34px]">
                  <span className={`h-2.5 w-2.5 rounded-full ${job.current ? 'pulse-dot bg-emerald-400' : 'bg-violet-400'}`} />
                </span>

                <div className="glass glass-shine rounded-[2rem] p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-white sm:text-2xl">{job.role}</h3>
                      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-300">
                        <span className="flex items-center gap-1.5 font-semibold text-pink-200"><Briefcase className="h-4 w-4" />{job.company}</span>
                        <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" />{job.location}</span>
                      </p>
                    </div>
                    <span className="pill">{job.current && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />}{job.period}</span>
                  </div>

                  {/* smooth height animation via grid rows */}
                  <ul className="mt-6 space-y-3">
                    {job.points.slice(0, 4).map((p) => <Bullet key={p}>{p}</Bullet>)}
                  </ul>
                  {job.points.length > 4 && (
                    <>
                      <div className="grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ gridTemplateRows: expanded ? '1fr' : '0fr', opacity: expanded ? 1 : 0 }}>
                        <ul className="space-y-3 overflow-hidden">
                          <li className="h-0" aria-hidden="true" />
                          {job.points.slice(4).map((p) => <Bullet key={p}>{p}</Bullet>)}
                        </ul>
                      </div>
                      <button
                        type="button"
                        onClick={() => setOpenIdx(expanded ? -1 : idx)}
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-200 transition hover:text-white"
                        aria-expanded={expanded}
                      >
                        {expanded ? 'Show less' : `Show all ${job.points.length} responsibilities`}
                        <ChevronDown className={`h-4 w-4 transition-transform duration-500 ${expanded ? 'rotate-180' : ''}`} />
                      </button>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Bullet({ children }) {
  return (
    <li className="flex gap-3 text-[15px] leading-relaxed text-slate-300">
      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-400 to-pink-400" />
      {children}
    </li>
  );
}

function Skills() {
  const [active, setActive] = useState('all');
  const groups = active === 'all' ? skillGroups : skillGroups.filter((g) => g.title === active);
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Technical skills" title={<>The <span className="text-liquid">toolkit</span> I reach for</>}>
          Every skill here comes straight from day-to-day work on real projects.
        </SectionHeading>

        <div className="reveal mb-10 flex flex-wrap justify-center gap-2">
          {['all', ...skillGroups.map((g) => g.title)].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setActive(t)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-500 ${active === t ? 'btn-liquid !px-4 !py-2' : 'glass text-slate-300 hover:-translate-y-0.5 hover:text-white'}`}
            >
              <span className="relative z-[2]">{t === 'all' ? 'All' : t}</span>
            </button>
          ))}
        </div>

        <div key={active} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => {
            const Icon = ICONS[g.icon];
            return (
              <div key={g.title} className="swap-in" style={{ '--i': i }}>
                <div className="tilt glass glass-shine glass-lift group h-full rounded-[1.75rem] p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400/30 to-violet-500/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="h-5 w-5 text-white" />
                    </span>
                    <h3 className="font-bold text-white">{g.title}</h3>
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {g.items.map((s) => (
                      <li key={s} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [open, setOpen] = useState(null);
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Recent projects" title={<>Things I&apos;ve <span className="text-liquid">built</span></>}>
          Enterprise and healthcare platforms where reliability, security and clear dashboards really matter.
        </SectionHeading>

        <div className="stagger grid gap-6 lg:grid-cols-3">
          {projects.map((p, i) => {
            const Icon = ICONS[p.icon];
            return (
              <div key={p.title} style={{ '--i': i }}>
                <article className="tilt glass glass-shine glass-lift group flex h-full flex-col rounded-[2rem] p-7">
                  <div className="flex items-start justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-violet-500/50 via-pink-500/40 to-cyan-400/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="h-6 w-6 text-white" />
                    </span>
                    <span className="font-mono text-sm text-slate-500">0{i + 1}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold leading-snug text-white">{p.title}</h3>
                  <p className="mt-1 text-sm font-medium text-pink-200">{p.stack}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{p.points[0]}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => <span key={t} className="pill">{t}</span>)}
                  </div>

                  <button type="button" onClick={() => setOpen(p)} className="mt-auto pt-6 text-left">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-200 transition group-hover:text-white">
                      Read the full story
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </button>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}

function ProjectModal({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    lenis?.stop();
    document.body.style.overflow = 'hidden';
    ref.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [onClose]);
  const Icon = ICONS[project.icon];
  return (
    <div className="modal-backdrop fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-md" onClick={onClose}>
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="modal-panel glass max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] !bg-[rgba(18,14,40,0.75)] p-7 outline-none sm:p-9"
      >
        <div className="flex items-start justify-between gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet-500/50 to-pink-500/40">
            <Icon className="h-6 w-6 text-white" />
          </span>
          <button type="button" onClick={onClose} className="rounded-full p-2 text-slate-300 transition duration-300 hover:rotate-90 hover:bg-white/10 hover:text-white" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>
        <h3 className="mt-5 text-2xl font-extrabold text-white">{project.title}</h3>
        <p className="mt-1 text-sm font-medium text-pink-200">{project.stack}</p>
        <ul className="mt-6 space-y-3">
          {project.points.map((pt, i) => (
            <li key={pt} style={{ '--i': i + 3 }} className="swap-in flex gap-3 text-[15px] leading-relaxed text-slate-200">
              <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-300" />
              {pt}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((t) => <span key={t} className="pill">{t}</span>)}
        </div>
      </div>
    </div>
  );
}

function Education() {
  return (
    <section id="education" className="py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading eyebrow="Education" title={<>Where it <span className="text-liquid">all started</span></>} />
        <div className="reveal">
          <div className="tilt glass glass-shine relative overflow-hidden rounded-[2rem] p-8 sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 w-48 opacity-40"><div className="orb w-full" /></div>
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-3xl bg-gradient-to-br from-cyan-400/40 to-violet-500/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
                <GraduationCap className="h-8 w-8 text-white" />
              </span>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white">{education.degree}</h3>
                <p className="mt-1 text-slate-300">{education.school}, {education.location}</p>
              </div>
              <span className="pill self-start text-sm sm:self-center">Graduated: {education.year}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const rows = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
    { icon: MapPin, label: 'Location', value: profile.location },
  ];
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="reveal glass relative overflow-hidden rounded-[2.5rem] p-8 sm:p-14">
          <div className="blob blob-1 !absolute !-left-40 !-top-40 !h-80 !w-80 !opacity-40" />
          <div className="blob blob-2 !absolute !-bottom-40 !-right-40 !top-auto !h-80 !w-80 !opacity-40" />

          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <span className="eyebrow"><Sparkles className="h-3.5 w-3.5" />Contact</span>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                <span className="line-mask"><span>Have a project in mind?</span></span>
                <span className="line-mask" style={{ '--i': 1 }}><span className="text-liquid">Let&apos;s build it.</span></span>
              </h2>
              <p className="mt-4 max-w-md text-[color:var(--muted)]">
                Whether it&apos;s a new full-stack product, an API that needs to scale, or a team that
                needs another MERN developer — I&apos;d love to hear from you.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <LiquidButton href={`mailto:${profile.email}`}><Mail className="h-4 w-4" />Send an email</LiquidButton>
                <LiquidButton href={profile.whatsappHref} target="_blank" rel="noreferrer" variant="glass"><MessageCircle className="h-4 w-4" />WhatsApp</LiquidButton>
              </div>
            </div>

            <div className="stagger space-y-3">
              {rows.map(({ icon: Icon, label, value, href }, i) => (
                <div key={label} style={{ '--i': i }} className="glass glass-shine group flex items-center gap-4 rounded-2xl p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 transition-transform duration-500 group-hover:scale-110"><Icon className="h-5 w-5 text-pink-200" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] uppercase tracking-widest text-slate-400">{label}</p>
                    {href
                      ? <a href={href} className="block truncate font-semibold text-white transition hover:text-pink-200">{value}</a>
                      : <p className="truncate font-semibold text-white">{value}</p>}
                  </div>
                  {href && <CopyButton value={value} label={label} />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-4 pb-10 pt-4">
      <div className="glass mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 rounded-3xl px-6 py-5 text-sm text-slate-400 sm:flex-row">
        <p className="flex items-center gap-2"><Code className="h-4 w-4 text-pink-300" />© {new Date().getFullYear()} {profile.name} · {profile.title}</p>
        <a href="#home" className="inline-flex items-center gap-1.5 transition hover:text-white">Back to top <ArrowUp className="h-4 w-4" /></a>
      </div>
    </footer>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <a
      href="#home"
      data-magnetic
      aria-label="Back to top"
      className={`glass fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full text-white transition-all duration-700 ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'}`}
    >
      <ArrowUp className="h-5 w-5" />
    </a>
  );
}

export default function App() {
  const [ready, setReady] = useState(reducedMotion());
  useEffect(() => {
    if (ready) return undefined;
    const t = setTimeout(() => setReady(true), 1350);
    return () => clearTimeout(t);
  }, [ready]);

  useSmoothScroll();
  useReveal(ready);
  usePointerFX();

  return (
    <>
      <Preloader done={ready} />
      <ScrollProgress />
      <LiquidCursor />

      <div className="aurora" aria-hidden="true">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>
      <div className="grain" aria-hidden="true" />

      <Navbar />
      <main>
        <Hero ready={ready} />
        <StackMarquee />
        <About />
        <Wave />
        <Experience />
        <Skills />
        <Wave flip />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
