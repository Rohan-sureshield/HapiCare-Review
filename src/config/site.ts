/**
 * Site-wide configuration and feature flags.
 * Everything that management may need to switch on/off lives here.
 */

/** Public production origin. Used for canonical URLs, Open Graph and the sitemap. */
export const SITE_URL = 'https://www.hapicare.com';

export const SITE_NAME = 'HapiCare';

/**
 * Review mode, set with the NEXT_PUBLIC_REVIEW environment variable at build time
 * (the GitHub Pages workflow sets it to "true"). Review mode adds the "All pages" menu and a small
 * review banner, and asks search engines not to index the site. Set it to "false" for the public launch.
 */
export const IS_PREVIEW: boolean = process.env.NEXT_PUBLIC_REVIEW === 'true';

/** Base path the site is served under (e.g. '/hapicare-site' on GitHub Pages; '' on a custom domain). */
export const BASE_PATH: string = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/**
 * HapiCare + IntegrityShield section.
 *  - 'hidden'   : nothing about IntegrityShield is shown publicly (safe default).
 *  - 'preview'  : section is shown with a visible "pending approval" label (internal review only).
 *  - 'approved' : section is shown without the label. Only use once scope + wording are signed off
 *                 (see docs/content-claims.md, items I-1 to I-4).
 */
export type IntegrationMode = 'hidden' | 'preview' | 'approved';
export const INTEGRITYSHIELD_MODE: IntegrationMode = IS_PREVIEW ? 'preview' : 'hidden';

/**
 * Demo-request endpoint. Leave empty until a real CRM/email endpoint exists.
 * When empty, the form validates and clearly tells the visitor it was NOT sent.
 * Expected contract: POST JSON { name, email, organization, role, interest, message } → 2xx on success.
 */
export const DEMO_REQUEST_ENDPOINT = '';

/** Existing legal pages on the live site (verified to exist in the live footer). */
export const LEGAL_LINKS = {
  privacy: 'https://www.hapicare.com/privacy-policy',
  terms: 'https://www.hapicare.com/terms-of-service',
};

/** Pricing is intentionally not published yet. Flip to true once an approved pricing page exists. */
export const SHOW_PRICING = false;

/**
 * Compare page. Hidden from navigation, links and the sitemap until management is ready
 * (review comment, 27 Oct 2026). The page still exists at /compare for internal review and is noindexed.
 */
export const SHOW_COMPARE = false;
