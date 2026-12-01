import type { PageMeta } from '../lib/seo';
import { SHOW_COMPARE } from '../config/site';
import { breadcrumbLd, faqLd, organizationLd } from '../lib/seo';
import { modules, moduleBySlug } from '../data/modules';
import { solutions, solutionBySlug } from '../data/solutions';
import { articles, articleBySlug } from '../data/articles';
import { faqs } from '../data/faqs';


/**
 * Per-route SEO metadata (title, description, canonical path, JSON-LD) and the concrete paths of
 * dynamic routes. Kept free of components so server files (the app folder pages and the sitemap) can import it.
 */
export interface RouteDef {
  path: string;
  /** Returns null when a dynamic param does not exist (→ 404). */
  meta: (params: Record<string, string>) => PageMeta | null;
  /** Concrete paths for prerendering + sitemap (dynamic routes). */
  paths?: () => string[];
}

export const routes: RouteDef[] = [
  {
    path: '/',
    meta: () => ({
      path: '/',
      title: 'HapiCare — Medical Staff Operations Platform for Hospitals',
      description:
        'HapiCare connects provider onboarding and credentialing workflows, policy attestations, staff education and CME, and medical directive attestations in one platform for hospitals and medical staff offices.',
      jsonLd: [organizationLd],
    }),
  },
  {
    path: '/platform',
    meta: () => ({
      path: '/platform',
      title: 'Platform — Connected Medical Staff Operations Software',
      description:
        'One AI-native platform, nine connected modules: CAPSmart, P&P Manager, EduSmart, MDManager, Document Vault, Provider Portal, Event & Grand Rounds Manager, Integrity Monitoring and Contract Manager.',
      jsonLd: [breadcrumbLd([{ name: 'Platform', path: '/platform' }])],
    }),
  },
  {
    path: '/platform/:slug',
    paths: () => modules.map((m) => `/platform/${m.slug}`),
    meta: ({ slug }) => {
      const m = moduleBySlug(slug);
      if (!m) return null;
      return {
        path: `/platform/${m.slug}`,
        title: m.meta.title,
        description: m.meta.description,
        jsonLd: [
          breadcrumbLd([
            { name: 'Platform', path: '/platform' },
            { name: m.name, path: `/platform/${m.slug}` },
          ]),
        ],
      };
    },
  },
  {
    path: '/solutions',
    meta: () => ({
      path: '/solutions',
      title: 'Who HapiCare Is For — Medical Staff Offices, Hospitals & Health Systems',
      description:
        'HapiCare is built for medical staff offices and the hospital and health-system leaders who depend on them. See how the platform fits each team.',
    }),
  },
  {
    path: '/solutions/:slug',
    paths: () => solutions.map((s) => `/solutions/${s.slug}`),
    meta: ({ slug }) => {
      const s = solutionBySlug(slug);
      if (!s) return null;
      return { path: `/solutions/${s.slug}`, title: s.meta.title, description: s.meta.description };
    },
  },
  {
    path: '/integrations',
    meta: () => ({
      path: '/integrations',
      title: 'Integrations & Interoperability',
      description:
        'How HapiCare connects with the systems around medical staff operations, what to confirm about integrations, and how integrations differ from partnerships and roadmap items.',
    }),
  },
  {
    path: '/compare',
    meta: () => ({
      path: '/compare',
      noindex: !SHOW_COMPARE,
      title: 'Compare HapiCare with Credentialing Software Vendors',
      description:
        'Compare everything HapiCare offers with symplr, CredentialStream, MD-Staff, MedTrainer, QGenda, Medallion, Modio Health and Verisys, side by side, based on each vendor’s public materials.',
    }),
  },
  {
    path: '/resources',
    meta: () => ({
      path: '/resources',
      title: 'Insights for Medical Staff Operations',
      description:
        'Practical guides on credentialing, privileging, payer enrollment, policy attestations, sanctions screening and evaluating medical staff software.',
    }),
  },
  {
    path: '/resources/faqs',
    meta: () => ({
      path: '/resources/faqs',
      title: 'FAQs — HapiCare, Credentialing & Medical Staff Operations',
      description:
        'Answers about HapiCare’s modules, credentialing and privileging terms, documents and verification, integrations, CAQH and payer enrollment, implementation and pricing.',
      jsonLd: [faqLd(faqs.map((f) => ({ q: f.q, a: f.a })))],
    }),
  },
  {
    path: '/resources/:slug',
    paths: () => articles.map((a) => `/resources/${a.slug}`),
    meta: ({ slug }) => {
      const a = articleBySlug(slug);
      if (!a) return null;
      return {
        path: `/resources/${a.slug}`,
        title: a.title.charAt(0).toUpperCase() + a.title.slice(1),
        description: a.summary,
        ogType: 'article',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: a.title,
            description: a.summary,
            publisher: { '@type': 'Organization', name: 'HapiCare' },
            ...(a.published ? { datePublished: a.published } : {}),
          },
        ],
      };
    },
  },
  {
    path: '/about',
    meta: () => ({
      path: '/about',
      title: 'About HapiCare',
      description: 'HapiCare builds software for medical staff operations in hospitals, medical staff offices and healthcare networks.',
    }),
  },
  {
    path: '/request-demo',
    meta: () => ({
      path: '/request-demo',
      title: 'Request a Demo',
      description: 'Request a HapiCare demo focused on your medical staff office workflows: onboarding, policies, education and medical directives.',
    }),
  },
];

export const notFoundMeta: PageMeta = {
  path: '/404',
  title: 'Page not found',
  description: 'The page you were looking for could not be found.',
  noindex: true,
};

/** All concrete public paths (for prerender + sitemap). */
export function allPaths(): string[] {
  return routes.flatMap((r) => (r.paths ? r.paths() : r.path.includes(':') ? [] : [r.path]));
}

/** Paths listed in sitemap.xml (excludes pages that are not public yet). */
export function sitemapPaths(): string[] {
  return allPaths().filter((p) => SHOW_COMPARE || p !== '/compare');
}

/** Metadata for a concrete path, e.g. '/platform/capsmart'. Static routes win over dynamic ones. */
export function metaFor(pathname: string): PageMeta {
  const ordered = [...routes].sort((a, b) => Number(a.path.includes(':')) - Number(b.path.includes(':')));
  const parts = pathname.split('/');
  for (const r of ordered) {
    const pat = r.path.split('/');
    if (pat.length !== parts.length) continue;
    const params: Record<string, string> = {};
    if (!pat.every((seg, i) => (seg.startsWith(':') ? ((params[seg.slice(1)] = parts[i]), true) : seg === parts[i]))) continue;
    const m = r.meta(params);
    if (m) return m;
  }
  return notFoundMeta;
}
