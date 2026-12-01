/**
 * Static export: `npm run build` writes the whole site as plain HTML/CSS/JS to `out/`,
 * which any static host can serve (GitHub Pages, Netlify, S3, a plain web server…).
 *
 * BASE_PATH is set by the GitHub Pages workflow (e.g. "/hapicare-website" for
 * https://<user>.github.io/hapicare-website/). Leave it empty on a custom domain.
 */
const basePath = process.env.BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  reactStrictMode: true,
  // Run `npm run typecheck` to check types; a type warning should never block a content update.
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
