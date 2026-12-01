import { SITE_NAME, SITE_URL } from '../config/site';

export interface PageMeta {
  /** Page title without the brand suffix. */
  title: string;
  description: string;
  /** Canonical path, e.g. '/platform/capsmart'. */
  path: string;
  ogType?: 'website' | 'article';
  /** Optional JSON-LD objects rendered as <script type="application/ld+json">. */
  jsonLd?: object[];
  noindex?: boolean;
}

export function fullTitle(meta: PageMeta): string {
  return meta.path === '/' ? meta.title : `${meta.title} | ${SITE_NAME}`;
}

export function canonical(meta: PageMeta): string {
  return `${SITE_URL}${meta.path === '/' ? '/' : `${meta.path}/`}`;
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Head tags as an HTML string — used at build time when prerendering each route. */
export function headTags(meta: PageMeta): string {
  const t = esc(fullTitle(meta));
  const d = esc(meta.description);
  const url = canonical(meta);
  const tags = [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:site_name" content="${SITE_NAME}">`,
    `<meta property="og:type" content="${meta.ogType ?? 'website'}">`,
    `<meta property="og:title" content="${t}">`,
    `<meta property="og:description" content="${d}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${SITE_URL}/hapicare-logo.png">`,
    `<meta name="twitter:card" content="summary">`,
  ];
  if (meta.noindex) tags.push('<meta name="robots" content="noindex">');
  for (const obj of meta.jsonLd ?? []) {
    tags.push(
      `<script type="application/ld+json" data-seo>${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`,
    );
  }
  return tags.join('\n    ');
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

/** Keeps document head in sync during client-side navigation. */
export function applyMeta(meta: PageMeta) {
  document.title = fullTitle(meta);
  setMeta('name', 'description', meta.description);
  setMeta('property', 'og:title', fullTitle(meta));
  setMeta('property', 'og:description', meta.description);
  setMeta('property', 'og:url', canonical(meta));
  setMeta('property', 'og:type', meta.ogType ?? 'website');
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = canonical(meta);
  document.head.querySelectorAll('script[data-seo]').forEach((s) => s.remove());
  for (const obj of meta.jsonLd ?? []) {
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.dataset.seo = '';
    s.textContent = JSON.stringify(obj);
    document.head.appendChild(s);
  }
}

export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/hapicare-logo.png`,
};

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
}
