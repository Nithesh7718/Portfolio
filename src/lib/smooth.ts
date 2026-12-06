import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const scrollState = { velocity: 0, scroll: 0 };
export const intro = { delay: 0 };

let lenis: Lenis | null = null;
let tickerFn: ((t: number) => void) | null = null;

export function initSmoothScroll() {
  if (typeof window === 'undefined' || lenis || prefersReducedMotion()) return;

  lenis = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
    anchors: false,
    prevent: (node) =>
      node.hasAttribute('data-lenis-prevent') ||
      node.tagName === 'TEXTAREA' ||
      node.tagName === 'PRE' ||
      Boolean(node.closest('[data-lenis-prevent]')),
  });
  lenis.on('scroll', (instance: Lenis) => {
    scrollState.velocity = instance.velocity;
    scrollState.scroll = instance.scroll;
    ScrollTrigger.update();
  });

  tickerFn = (t: number) => {
    lenis?.raf(t * 1000);
  };
  gsap.ticker.add(tickerFn);
  gsap.ticker.lagSmoothing(500, 33);
}

export function destroySmoothScroll() {
  if (tickerFn) {
    gsap.ticker.remove(tickerFn);
    tickerFn = null;
  }
  if (lenis) {
    lenis.destroy();
    lenis = null;
  }
  scrollState.velocity = 0;
  scrollState.scroll = 0;
}

export function stopScroll() {
  lenis?.stop();
  document.documentElement.classList.add('lenis-stopped');
}

export function startScroll() {
  document.documentElement.classList.remove('lenis-stopped');
  lenis?.start();
}

export function scrollToTarget(target: string | HTMLElement, offset = -76) {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;
  if (lenis && !prefersReducedMotion()) {
    lenis.resize();
    const targetTop = Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset);
    lenis.scrollTo(targetTop, {
      duration: 0.9,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
  } else {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}

export { gsap, ScrollTrigger };
