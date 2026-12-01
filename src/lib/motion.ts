/**
 * Motion helpers.
 *
 * Content is always visible in the prerendered HTML. Only when JavaScript runs (html.js) do
 * reveal targets start hidden, and an IntersectionObserver brings each one in as it enters the
 * viewport. Reduced-motion users get everything immediately.
 */
import { useEffect, useRef, useState, type RefObject } from 'react';

/** Elements that animate in on scroll on every page, without per-page wiring. */
const AUTO_SELECTORS = [
  '[data-reveal]',
  '.section-heading',
  '.grid > *',
  '.caps > *',
  '.trust > li',
  '.cmp-grid > li',
  '.article-grid > li',
  '.pf-module',
  '.scenario > li',
  '.questions > li',
  '.focus-card',
  '.fit-card',
  '.matrix',
  '.sources',
  '.prose',
  '.accordion',
  '.inline-cta',
  '.cta-panel',
  '.takeaways',
  '.faq-group',
  '.timeline > li',
  '.method',
  '.demo__card',
].join(',');

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/** Tags reveal targets on the current page and observes them. Re-runs on route change. */
export function useAutoReveal(key: string) {
  useEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;
    const root = document.getElementById('main');
    if (!root) return;
    const nodes = Array.from(root.querySelectorAll<HTMLElement>(AUTO_SELECTORS)).filter(
      (el) => !el.closest('.page-hero, .hx, .ps--sticky') && !el.classList.contains('rv-in'),
    );
    // Stagger siblings that reveal together.
    const counts = new Map<Element | null, number>();
    for (const el of nodes) {
      const n = counts.get(el.parentElement) ?? 0;
      counts.set(el.parentElement, n + 1);
      el.style.setProperty('--rv-i', String(Math.min(n, 6)));
      el.classList.add('rv');
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('rv-in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [key]);
}

/** True once the element has scrolled into view (stays true). */
export function useInView<T extends Element>(ref: RefObject<T | null>, rootMargin = '0px 0px -15% 0px') {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin, threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return seen;
}

/**
 * Calls `onProgress` with how far the element has travelled through the viewport (0 → 1),
 * throttled to animation frames. `mode: 'sticky'` measures across the element's own scroll length.
 */
export function useScrollProgress<T extends HTMLElement>(
  onProgress: (p: number) => void,
  mode: 'through' | 'sticky' = 'through',
  enabled = true,
) {
  const ref = useRef<T>(null);
  const cb = useRef(onProgress);
  cb.current = onProgress;
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p: number;
      if (mode === 'sticky') p = -r.top / Math.max(1, r.height - vh);
      else p = (vh - r.top) / (vh + r.height * 0.35);
      cb.current(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [mode, enabled]);
  return ref;
}

/** Media query as state (false during prerender). */
export function useMedia(query: string) {
  const [match, setMatch] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return match;
}

/**
 * A counter that advances every `ms` while the element is on screen and the tab is visible.
 * Drives the looping "live" product illustrations. Stays at 0 for reduced motion.
 */
export function useLiveTick<T extends Element>(ms: number) {
  const ref = useRef<T>(null);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let visible = false;
    const el = ref.current;
    const io =
      el && 'IntersectionObserver' in window
        ? new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.2 })
        : null;
    if (io && el) io.observe(el);
    else visible = true;
    const id = window.setInterval(() => {
      if (visible && !document.hidden) setTick((t) => t + 1);
    }, ms);
    return () => {
      window.clearInterval(id);
      io?.disconnect();
    };
  }, [ms]);
  return [ref, tick] as const;
}
