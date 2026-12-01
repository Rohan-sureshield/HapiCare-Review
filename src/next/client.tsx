'use client';
/**
 * The one place where the server-rendered Next.js files hand over to interactive React.
 * Everything imported from here is a client component (still prerendered to static HTML).
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useAutoReveal } from '../lib/motion';
import { Link, ParamsProvider, useLocation } from '../lib/router';
import { IS_PREVIEW } from '../config/site';
import { metaFor, sitemapPaths } from '../routing/meta';
import { SiteHeader } from '../components/layout/SiteHeader';
import { SiteFooter } from '../components/layout/SiteFooter';

import { HomePage } from '../views/HomePage';
import { PlatformPage } from '../views/PlatformPage';
import { ProductPage } from '../views/ProductPage';
import { SolutionsIndexPage, SolutionPage } from '../views/SolutionPages';
import { IntegrationsPage } from '../views/IntegrationsPage';
import { CompareIndexPage } from '../views/CompareIndexPage';
import { FAQPage } from '../views/FAQPage';
import { ResourcesPage } from '../views/ResourcesPage';
import { ArticlePage } from '../views/ArticlePage';
import { AboutPage } from '../views/AboutPage';
import { RequestDemoPage } from '../views/RequestDemoPage';
import { NotFoundPage } from '../views/NotFoundPage';

/* ------------------------------------------------------------------ site shell */

/** Thin reading-progress line at the top of the viewport. */
function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      ref.current?.style.setProperty('--sp', String(max > 0 ? window.scrollY / max : 0));
    };
    const on = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, []);
  return <div ref={ref} className="scroll-progress" aria-hidden="true" />;
}

/** Review mode only: a menu listing every page, so reviewers can reach all of them. */
function PageIndex() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  const pages = sitemapPaths().map((p) => ({ p, title: metaFor(p).title.split(' — ')[0].split(' | ')[0] }));
  return (
    <div className="pidx">
      {open && (
        <nav className="pidx__menu" aria-label="All pages">
          <p className="pidx__h">All pages ({pages.length})</p>
          <ul>
            {pages.map((x) => (
              <li key={x.p}>
                <Link to={x.p} aria-current={x.p === pathname ? 'page' : undefined}>
                  <span>{x.title}</span>
                  <code>{x.p}</code>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <button type="button" className="pidx__btn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {open ? 'Close' : 'All pages'}
      </button>
    </div>
  );
}

export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      {IS_PREVIEW && (
        <div className="preview-banner" role="note">
          Design preview for internal review · product visuals use sample data
        </div>
      )}
      <ScrollProgress />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
      {IS_PREVIEW && <PageIndex />}
    </>
  );
}

/* ------------------------------------------------------------------ page frame */

let firstPage = true;

/**
 * Wraps every page (used by app/template.tsx, which remounts on each navigation): content rises into
 * view as it scrolls in, pages fade in on client-side navigation, and focus moves to the main
 * landmark for screen-reader users.
 */
export function PageFrame({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [isNav] = useState(() => !firstPage);
  useEffect(() => {
    firstPage = false;
  }, []);
  useEffect(() => {
    if (!isNav) return;
    const main = document.getElementById('main');
    if (main && document.activeElement && document.activeElement !== document.body) main.focus({ preventScroll: true });
  }, [isNav]);
  useAutoReveal(pathname);
  return <div className={isNav ? 'page page--nav' : 'page'}>{children}</div>;
}

/* ------------------------------------------------------------------ pages */

export const Home = () => <HomePage />;
export const Platform = () => <PlatformPage />;
export const Solutions = () => <SolutionsIndexPage />;
export const Integrations = () => <IntegrationsPage />;
export const Compare = () => <CompareIndexPage />;
export const Resources = () => <ResourcesPage />;
export const Faqs = () => <FAQPage />;
export const About = () => <AboutPage />;
export const RequestDemo = () => <RequestDemoPage />;
export const NotFound = () => <NotFoundPage />;

export const Product = ({ slug }: { slug: string }) => (
  <ParamsProvider value={{ slug }}>
    <ProductPage />
  </ParamsProvider>
);
export const Solution = ({ slug }: { slug: string }) => (
  <ParamsProvider value={{ slug }}>
    <SolutionPage />
  </ParamsProvider>
);
export const Article = ({ slug }: { slug: string }) => (
  <ParamsProvider value={{ slug }}>
    <ArticlePage />
  </ParamsProvider>
);
