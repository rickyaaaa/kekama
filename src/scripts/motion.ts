/**
 * Motion grammar: content is visible by default; motion only enhances.
 * Exponential ease-out, one orchestrated moment per section.
 * Everything here is skipped under prefers-reduced-motion.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE = 'expo.out';

function startClocks() {
  const pad = (n: number) => String(n).padStart(2, '0');
  const base = new Date();
  base.setHours(14, 32, 8, 0);
  const t0 = performance.now();
  const els = document.querySelectorAll<HTMLElement>('[data-clock], [data-cctv-clock]');
  const tick = () => {
    const d = new Date(base.getTime() + (performance.now() - t0));
    const time = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    els.forEach((el) => {
      el.textContent = el.hasAttribute('data-cctv-clock')
        ? `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} · ${time}`
        : time;
    });
  };
  tick();
  setInterval(tick, 1000);
}

function initLenis() {
  const lenis = new Lenis({ duration: 1.1, easing: (t: number) => 1 - Math.pow(1 - t, 4), anchors: { offset: -84 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

function heroIntro() {
  const words = gsap.utils.toArray<HTMLElement>('[data-split] .word');
  const items = gsap.utils.toArray<HTMLElement>('[data-hero-item]');
  const tl = gsap.timeline({ defaults: { ease: EASE } });
  tl.from(words, { yPercent: 110, duration: 1.3, stagger: 0.08 }, 0.15)
    .from(items, { y: 18, opacity: 0, filter: 'blur(6px)', duration: 1.1, stagger: 0.07, clearProps: 'filter' }, 0.3);

  // Subtle parallax: the copy drifts up and fades as the hero leaves
  gsap.to('[data-hero-copy]', {
    yPercent: -18,
    opacity: 0.2,
    ease: 'none',
    scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to('[data-hero]', {
    scale: 0.97,
    ease: 'none',
    scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true },
  });
}

function reveals() {
  // Group siblings so they stagger together
  const groups = new Map<Element, HTMLElement[]>();
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    const parent = el.parentElement!;
    if (!groups.has(parent)) groups.set(parent, []);
    groups.get(parent)!.push(el);
  });
  groups.forEach((els) => {
    gsap.from(els, {
      y: 28,
      opacity: 0,
      duration: 1.2,
      ease: EASE,
      stagger: 0.09,
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: els[0], start: 'top 88%', once: true },
    });
  });
}

function kvision() {
  const root = document.querySelector('[data-kv]');
  if (!root) return;
  const boxes = root.querySelectorAll('[data-kv-box]');
  gsap.from(boxes, {
    opacity: 0,
    scale: 1.25,
    duration: 0.9,
    ease: EASE,
    stagger: 0.12,
    scrollTrigger: { trigger: root, start: 'top 75%', once: true },
  });
}

function kinsight() {
  const root = document.querySelector('[data-ki]');
  if (!root) return;
  const line = root.querySelector('[data-ki-line]');
  const area = root.querySelector('[data-ki-area]');
  const dot = root.querySelector('[data-ki-dot]');
  const counters = root.querySelectorAll<HTMLElement>('[data-ki-count]');
  const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 80%', once: true } });
  tl.fromTo(line, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut' })
    .from(area, { opacity: 0, duration: 1 }, 0.6)
    .from(dot, { scale: 0, transformOrigin: 'center', duration: 0.5, ease: 'back.out(3)' }, 1.6);
  counters.forEach((el) => {
    const target = parseFloat(el.dataset.kiCount!);
    const dec = parseInt(el.dataset.decimals || '0', 10);
    const obj = { v: target * 0.92 };
    tl.to(obj, { v: target, duration: 1.6, ease: 'power3.out', onUpdate: () => (el.textContent = obj.v.toFixed(dec)) }, 0);
  });
  // Live breathing of the last reading
  const first = counters[0];
  if (first) {
    setInterval(() => {
      const base = parseFloat(first.dataset.kiCount!);
      first.textContent = (base + (Math.random() - 0.5) * 0.2).toFixed(1);
    }, 2600);
  }
}

function demo() {
  const root = document.querySelector<HTMLElement>('[data-demo]');
  if (!root) return;
  const sweep = root.querySelector('[data-sweep]');
  const dets = root.querySelectorAll('[data-det]:not([data-event])');
  const event = root.querySelector('[data-event]');
  const zone = root.querySelectorAll('[data-zone], [data-zone-label]');
  const eventChip = root.querySelector('[data-event-chip]');
  const user = root.querySelector('[data-msg-user]');
  const ai = root.querySelector('[data-msg-ai]');
  const typing = root.querySelector<HTMLElement>('[data-typing]');
  const answer = root.querySelector<HTMLElement>('[data-answer]');
  const ref = root.querySelector('[data-answer-ref]');
  const flowLine = root.querySelector('[data-flow-line]');
  const pulse = root.querySelector<HTMLElement>('[data-flow-pulse]');
  const steps = root.querySelectorAll<HTMLElement>('[data-step-node]');
  const full = answer?.dataset.full ?? '';

  // Reserve the answer's final height so typing never shifts layout
  if (answer) answer.style.minHeight = `${answer.offsetHeight}px`;

  const tl = gsap.timeline({ paused: true, defaults: { ease: EASE } });
  tl.set([dets, event, zone, eventChip, ref], { opacity: 0 })
    .set([user, ai], { opacity: 0, y: 14 })
    .set(flowLine, { scaleX: 0 })
    .call(() => answer && (answer.textContent = ''), [], 0)
    // 1. Scan
    .fromTo(sweep, { yPercent: -100, opacity: 1 }, { yPercent: 265, duration: 1.6, ease: 'power1.inOut' })
    .to(sweep, { opacity: 0, duration: 0.3 }, '>-0.2')
    // 2. Lock detections
    .fromTo(dets, { opacity: 0, scale: 1.4 }, { opacity: 1, scale: 1, duration: 0.7, stagger: 0.15 }, 0.7)
    .to(steps[0], { backgroundColor: '#2459CF', color: '#fff', duration: 0.4 }, 0.9)
    .to(zone, { opacity: 1, duration: 0.6 }, 1.4)
    .fromTo(event, { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: 0.6 }, 1.9)
    .to(eventChip, { opacity: 1, duration: 0.4 }, 2.2)
    .to(flowLine, { scaleX: 0.5, duration: 1.2, ease: 'power2.inOut' }, 2.2)
    // 3. Ask
    .to(user, { opacity: 1, y: 0, duration: 0.7 }, 2.7)
    .to(ai, { opacity: 1, y: 0, duration: 0.6 }, 3.4)
    .call(() => typing && (typing.style.display = 'flex'), [], 3.4)
    .call(() => typing && (typing.style.display = 'none'), [], 4.3)
    .to(steps[1], { backgroundColor: '#2459CF', color: '#fff', duration: 0.4 }, 4.2);

  // 4. Type the answer
  const typed = { n: 0 };
  tl.to(typed, {
    n: full.length,
    duration: full.length * 0.022,
    ease: 'none',
    onUpdate: () => answer && (answer.textContent = full.slice(0, Math.round(typed.n))),
  }, 4.3)
    .to(ref, { opacity: 1, duration: 0.6 }, '>')
    .to(flowLine, { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }, '<')
    .to(steps[2], { backgroundColor: '#2459CF', color: '#fff', duration: 0.4 }, '>-0.2');

  const cctv = root.querySelector('[data-cctv]');
  // Arm the start state while still off-screen, then play when in view
  ScrollTrigger.create({ trigger: cctv, start: 'top bottom', once: true, onEnter: () => { if (!tl.isActive() && tl.progress() === 0) tl.progress(0.001).pause(); } });
  ScrollTrigger.create({ trigger: cctv, start: 'top 70%', once: true, onEnter: () => tl.play() });

  // Workflow pulse keeps travelling once the story has played
  if (pulse) {
    tl.eventCallback('onComplete', () => {
      gsap
        .timeline({ repeat: -1, repeatDelay: 0.6 })
        .fromTo(pulse, { left: '16.66%' }, { left: '83.33%', duration: 2.6, ease: 'power1.inOut' }, 0)
        .fromTo(pulse, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0)
        .to(pulse, { opacity: 0, duration: 0.4 }, 2.2);
    });
  }
}

function cardTilt() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-card]').forEach((card) => {
    const preview = card.querySelector<HTMLElement>('[data-kv], [data-kc], [data-ki]');
    if (!preview) return;
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(preview, { x: x * 8, y: y * 6, duration: 0.8, ease: 'power3.out' });
    });
    card.addEventListener('pointerleave', () => gsap.to(preview, { x: 0, y: 0, duration: 1, ease: EASE }));
  });
}

startClocks();

if (!reduced) {
  gsap.registerPlugin(ScrollTrigger);
  initLenis();
  heroIntro();
  reveals();
  kvision();
  kinsight();
  demo();
  cardTilt();
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
