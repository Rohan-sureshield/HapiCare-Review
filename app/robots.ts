import type { MetadataRoute } from 'next';
import { IS_PREVIEW, SITE_URL } from '../src/config/site';

export const dynamic = 'force-static';

/** In review mode the whole site asks not to be indexed; otherwise everything is allowed. */
export default function robots(): MetadataRoute.Robots {
  return IS_PREVIEW
    ? { rules: { userAgent: '*', disallow: '/' } }
    : { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE_URL}/sitemap.xml` };
}
