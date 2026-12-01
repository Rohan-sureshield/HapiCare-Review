import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from '../../lib/router';
import { Icon, type IconName } from '../ui/Icon';
import { modules } from '../../data/modules';
import { solutions } from '../../data/solutions';
import { SHOW_COMPARE } from '../../config/site';
import { Logo } from './Logo';

interface MenuItem {
  to: string;
  label: string;
  desc?: string;
  icon?: IconName;
}
interface NavEntry {
  label: string;
  to: string;
  items?: MenuItem[];
  footer?: MenuItem;
}

export const nav: NavEntry[] = [
  {
    label: 'Platform',
    to: '/platform',
    items: modules.map((m) => ({ to: `/platform/${m.slug}`, label: m.name, desc: m.tagline, icon: m.icon })),
    footer: { to: '/platform', label: 'Platform overview' },
  },
  {
    label: 'Who it’s for',
    to: '/solutions',
    items: solutions.map((s) => ({ to: `/solutions/${s.slug}`, label: s.name, desc: s.hero.kicker, icon: s.icon })),
  },
  { label: 'Integrations', to: '/integrations' },
  ...(SHOW_COMPARE ? [{ label: 'Compare', to: '/compare' }] : []),
  {
    label: 'Resources',
    to: '/resources',
    items: [
      { to: '/resources/faqs', label: 'FAQs', desc: 'Answers on the platform, terms and scope', icon: 'info' },
      { to: '/resources', label: 'Insights', desc: 'Guides for medical staff operations', icon: 'book' },
      ...(SHOW_COMPARE
        ? [{ to: '/compare', label: 'Comparisons', desc: 'How HapiCare compares with alternatives', icon: 'layers' as IconName }]
        : []),
    ],
  },
  { label: 'About', to: '/about' },
];

function Dropdown({ entry }: { entry: NavEntry }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const id = useId();
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        ref.current?.querySelector('button')?.focus();
      }
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const active = pathname.startsWith(entry.to);
  return (
    <li
      ref={ref}
      className="nav__item"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        className={`nav__link${active ? ' is-active' : ''}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        {entry.label}
        <Icon name="chevronDown" size={16} className="nav__chev" />
      </button>
      <div id={id} className="nav__menu" hidden={!open}>
        <ul>
          {entry.items!.map((it) => (
            <li key={it.to + it.label}>
              <Link to={it.to} className="nav__menu-link">
                {it.icon && (
                  <span className="nav__menu-icon">
                    <Icon name={it.icon} size={18} />
                  </span>
                )}
                <span>
                  <strong>{it.label}</strong>
                  {it.desc && <span>{it.desc}</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {entry.footer && (
          <Link to={entry.footer.to} className="nav__menu-foot">
            {entry.footer.label} <Icon name="arrowRight" size={16} />
          </Link>
        )}
      </div>
    </li>
  );
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const panelId = useId();

  useEffect(() => setMobileOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container site-header__inner">
        <Link to="/" className="site-header__logo" aria-label="HapiCare home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="nav">
          <ul className="nav__list">
            {nav.map((entry) =>
              entry.items ? (
                <Dropdown key={entry.label} entry={entry} />
              ) : (
                <li key={entry.label} className="nav__item">
                  <Link to={entry.to} className="nav__link" matchCurrent="prefix">
                    {entry.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="site-header__actions">
          <Link to="/request-demo" className="btn btn--primary btn--sm site-header__cta">
            <span>Request a demo</span>
          </Link>
          <button
            type="button"
            className="site-header__burger"
            aria-expanded={mobileOpen}
            aria-controls={panelId}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <Icon name={mobileOpen ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>

      <div id={panelId} className="mobile-nav" hidden={!mobileOpen}>
        <nav aria-label="Mobile" className="container">
          {nav.map((entry) => (
            <div key={entry.label} className="mobile-nav__group">
              <Link to={entry.to} className="mobile-nav__top">
                {entry.label}
              </Link>
              {entry.items && (
                <ul>
                  {entry.items
                    .filter((it) => it.to !== entry.to)
                    .map((it) => (
                      <li key={it.to + it.label}>
                        <Link to={it.to}>{it.label}</Link>
                      </li>
                    ))}
                </ul>
              )}
            </div>
          ))}
          <Link to="/request-demo" className="btn btn--primary mobile-nav__cta">
            <span>Request a demo</span>
            <Icon name="arrowRight" size={18} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
