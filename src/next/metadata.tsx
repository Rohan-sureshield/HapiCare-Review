/**
 * Turns the site's per-page metadata (src/routing/meta.ts) into Next.js Metadata and JSON-LD.
 * Server-only helpers: no hooks, no browser APIs.
 */
import type { Metadata } from 'next';
import { IS_PREVIEW, SITE_NAME, SITE_URL } from '../config/site';
import { canonical, fullTitle, type PageMeta } from '../lib/seo';

export function toMetadata(meta: PageMeta): Metadata {
  const title = fullTitle(meta);
  const url = canonical(meta);
  return {
    title: { absolute: title },
    description: meta.description,
    alternates: { canonical: url },
    openGraph: {
      siteName: SITE_NAME,
      type: meta.ogType ?? 'website',
      title,
      description: meta.description,
      url,
      images: [`${SITE_URL}/hapicare-logo.png`],
    },
    twitter: { card: 'summary' },
    ...(meta.noindex || IS_PREVIEW ? { robots: { index: false, follow: !meta.noindex } } : {}),
  };
}

export function JsonLd({ meta }: { meta: PageMeta }) {
  return (
    <>
      {(meta.jsonLd ?? []).map((obj, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(obj).replace(/</g, '\\u003c') }}
        />
      ))}
    </>
  );
}
