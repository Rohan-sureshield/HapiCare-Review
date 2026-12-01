import type { MetadataRoute } from 'next';
import { SITE_URL } from '../src/config/site';
import { sitemapPaths } from '../src/routing/meta';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return sitemapPaths().map((p) => ({ url: `${SITE_URL}${p === '/' ? '/' : `${p}/`}`, lastModified }));
}
