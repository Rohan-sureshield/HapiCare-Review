/**
 * "The platform" showcase (homepage).
 * Plays through all nine modules on its own — each shows its hero, description and live interface —
 * and visitors can jump to any module from the names below. Pauses on hover/focus, when off screen,
 * when the tab is hidden, and via the pause button. Reduced motion: no auto-advance.
 */
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { Link } from '../../lib/router';
import { prefersReducedMotion } from '../../lib/motion';
import { modules } from '../../data/modules';
import { moduleVisuals } from '../visuals/ModuleVisuals';
import { Icon } from '../ui/Icon';

const DWELL_MS = 7000;

export function PlatformStory() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const rail = useRef<HTMLDivElement>(null);
  const running = !paused && !hover && visible && !reduced;

  useEffect(() => setReduced(prefersReducedMotion()), []);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // Advance; restarting the timer whenever the module changes.
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => {
      if (!document.hidden) setActive((a) => (a + 1) % modules.length);
    }, DWELL_MS);
    return () => window.clearTimeout(id);
  }, [running, active]);
  // Keep the active name in view on narrow screens (scroll the rail only, never the page).
  useEffect(() => {
    const r = rail.current;
    const b = tabs.current[active];
    if (!r || !b || r.scrollWidth <= r.clientWidth) return;
    r.scrollTo({ left: b.offsetLeft - r.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' });
  }, [active]);

  const go = (i: number) => setActive((i + modules.length) % modules.length);
  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: modules.length - 1 };
    if (e.key in map) {
      e.preventDefault();
      const n = (map[e.key] + modules.length) % modules.length;
      go(n);
      tabs.current[n]?.focus();
    }
  };

  const m = modules[active];
  const V = moduleVisuals[m.slug];

  return (
    <section
      className="ps pst"
      id="platform"
      aria-labelledby="ps-title"
      ref={ref}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHover(false);
      }}
    >
      <div className="ps__bg" aria-hidden="true">
        <i className="ps__aura ps__aura--a" style={{ transform: `translate(${(active % 3) * 18 - 18}%, ${(active % 2) * 10}%)` }} />
        <i className="ps__aura ps__aura--b" />
        <i className="ps__dots" />
      </div>

      <div className="container pst__inner">
        <header className="pst__head" data-reveal>
          <div>
            <p className="kicker kicker--on-dark">The platform</p>
            <h2 id="ps-title">
              Nine integrated modules. <span className="grad-text">One provider file or hundreds,</span> all managed
              efficiently.
            </h2>
          </div>
          <div className="pst__ctrl">
            <span className="pst__count" aria-hidden="true">
              <b>{String(active + 1).padStart(2, '0')}</b> / {String(modules.length).padStart(2, '0')}
            </span>
            <button type="button" className="pst__btn" onClick={() => go(active - 1)} aria-label="Previous module">
              <Icon name="arrowRight" size={18} className="pst__flip" />
            </button>
            <button
              type="button"
              className="pst__btn"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play module tour' : 'Pause module tour'}
              aria-pressed={paused}
            >
              <Icon name={paused ? 'play' : 'pause'} size={16} />
            </button>
            <button type="button" className="pst__btn" onClick={() => go(active + 1)} aria-label="Next module">
              <Icon name="arrowRight" size={18} />
            </button>
          </div>
        </header>

        <div
          className="pst__stage"
          role="tabpanel"
          id="pst-panel"
          aria-labelledby={`pst-tab-${active}`}
          aria-live={running ? 'off' : 'polite'}
        >
          <div className="pst__text" key={`t-${m.slug}`}>
            <p className="ps__kicker">
              <span className="ps__chip">
                <Icon name={m.icon} size={16} />
              </span>
              {m.kicker ?? m.tagline}
            </p>
            <h3 className="pst__name">{m.name}</h3>
            <p className="pst__headline">{m.hero.title}</p>
            <ul className="pst__points">
              {m.capabilities.slice(0, 3).map((c, i) => (
                <li key={c.title} style={{ ['--i' as string]: i } as CSSProperties}>
                  <Icon name="check" size={15} />
                  {c.title}
                </li>
              ))}
            </ul>
            <Link to={`/platform/${m.slug}`} className="ps__link">
              Explore {m.name} <Icon name="arrowRight" size={16} />
            </Link>
          </div>
          <div className="pst__visual" key={`v-${m.slug}`}>
            <span className="pst__ghost" aria-hidden="true">
              {String(active + 1).padStart(2, '0')}
            </span>
            <div className="ps__card pst__card">
              <V />
            </div>
          </div>
        </div>

        <div className="pst__rail" ref={rail}>
          <div className="pst__tabs" role="tablist" aria-label="Platform modules" onKeyDown={onKey}>
            {modules.map((x, i) => (
              <button
                key={x.slug}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`pst-tab-${i}`}
                aria-selected={i === active}
                aria-controls="pst-panel"
                tabIndex={i === active ? 0 : -1}
                className={`pst__tab${i < active ? ' is-past' : ''}`}
                onClick={() => go(i)}
              >
                <span className="pst__tab-ico">
                  <Icon name={x.icon} size={16} />
                </span>
                <span className="pst__tab-name">{x.name}</span>
                <span className="pst__tab-line" aria-hidden="true">
                  <span
                    key={`${active}-${running}`}
                    className={i === active && running ? 'is-running' : undefined}
                    style={{ animationDuration: `${DWELL_MS}ms` }}
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
