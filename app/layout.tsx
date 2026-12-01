import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { introBodyScript, introHeadScript, introHtml } from '../src/brand/intro';
import { BASE_PATH, SITE_URL } from '../src/config/site';
import { SiteChrome } from '../src/next/client';

import '../src/styles/tokens.css';
import '../src/styles/global.css';
import '../src/styles/components.css';
import '../src/styles/visuals.css';
import '../src/styles/motion.css';
import '../src/styles/home.css';
import '../src/styles/visuals2.css';
import '../src/styles/intro.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: `${BASE_PATH}/favicon.png` },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#043e4e',
};

const inner = (tag: string) => tag.replace(/^<script>/, '').replace(/<\/script>$/, '');

/**
 * The brand intro (src/brand/intro.ts) is plain HTML + CSS with two small inline scripts, so it
 * paints before React loads and also works without JavaScript. The scripts add classes to <html>
 * before hydration, hence suppressHydrationWarning on <html> and <body>.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-US" suppressHydrationWarning>
      <head>
        {/* Satoshi, the typeface used on hapicare.com (Fontshare) */}
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap" />
        <script dangerouslySetInnerHTML={{ __html: inner(introHeadScript) }} />
      </head>
      <body suppressHydrationWarning>
        <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: introHtml() }} />
        <script dangerouslySetInnerHTML={{ __html: inner(introBodyScript) }} />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
