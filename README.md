# HapiCare website (Next.js)

The HapiCare marketing site, built with **Next.js (App Router) + React + TypeScript** and exported as a
**static site**: `npm run build` writes plain HTML, CSS and JavaScript to `out/`. Every page is prerendered,
so search engines get real content, titles and descriptions before any JavaScript runs.

## Put it on GitHub Pages (no Node.js needed on your computer)

GitHub builds the site for you with the workflow in `.github/workflows/deploy.yml`.

1. **Create a repository** on github.com (for example `hapicare-website`). It can be public or private
   (GitHub Pages on a private repository needs a paid GitHub plan).
2. **Upload the files.** On the new repository's page choose **uploading an existing file**, then drag in
   *everything inside* the `hapicare-next` folder (including the `.github` folder) and commit to `main`.
   If `.github` doesn't come through (Windows sometimes hides dot-folders), use **Add file → Create new file**,
   name it `.github/workflows/deploy.yml`, and paste in the contents of that file.
3. **Turn on Pages:** repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open the **Actions** tab. The "Deploy to GitHub Pages" run takes about 2 minutes. When it is green, the site
   is live at `https://<your-username>.github.io/<repository-name>/`.

Every later change (editing a file on github.com and committing) rebuilds and republishes automatically.
If a run fails, open it in the **Actions** tab. The red step shows the error.

### Review mode vs launch

The workflow builds in **review mode** (`NEXT_PUBLIC_REVIEW: 'true'`): a small review banner, an
**All pages** menu in the corner, and a `noindex` instruction so search engines don't index the review copy.
For the public launch, change it to `'false'` in `.github/workflows/deploy.yml`.

### Custom domain (e.g. www.hapicare.com)

Settings → Pages → Custom domain. The workflow detects it and builds without the `/<repository-name>` prefix.

## Running it locally (optional, needs Node.js 18.18+)

```bash
npm install
npm run dev        # http://localhost:3000 with live reload
npm run build      # static site in out/
npm run typecheck  # TypeScript check
```

## Where things live

| What | Where |
|---|---|
| Routes (one folder per URL), layout, 404, sitemap, robots | `app/` |
| Page content and layout | `src/views/` |
| Components and animated visuals | `src/components/` |
| Text and data: modules, FAQs, integrations, articles, audiences, compare | `src/data/` |
| Page titles, descriptions, structured data | `src/routing/meta.ts` |
| Feature flags (compare page, demo form endpoint, legal links) | `src/config/site.ts` |
| Brand tokens, styles and motion | `src/styles/` |
| Brand intro | `src/brand/intro.ts`, `src/styles/intro.css` |
| Claims ledger and open questions | `docs/content-claims.md` |
| Static files (logo, favicon) | `public/` |

Content is plain TypeScript data: edit the text in `src/data/` and the pages pick it up.

### How the Next.js pieces fit

- `app/**/page.tsx` are server files: they set each page's metadata and render the page.
- `src/next/client.tsx` is the boundary to interactive React. The site shell (header, footer, progress line,
  review menu) and every page view are client components, still prerendered to static HTML.
- `src/lib/router.tsx` gives components a small `Link` / `useLocation` / `useParams` / `useSearchParam` API on
  top of `next/link` and `next/navigation`, so links are prefetched and respect the GitHub Pages base path.
- `app/template.tsx` remounts on each navigation, so every page gets its entrance and scroll-reveal animations.

## Brand intro and motion

- **Intro** (`src/brand/intro.ts`, `src/styles/intro.css`, placed by `app/layout.tsx`): plays once per browser session on the blue brand
  field. Logo dots pop in one by one, "happier and safer." appears and fades, then the HapiCare wordmark
  rises in letter by letter and the panel lifts away. It is part of every page's HTML, so it paints
  before JavaScript loads. It is CSS-driven, so it also clears itself without JavaScript. Visitors can skip it
  (button, click, Esc or Enter), and it can be replayed from the footer or forced with `?intro`. With reduced
  motion it shows the finished logo briefly and fades.
- **Logo** (`src/brand/logoData.ts`): vector paths traced from the official PNG, used by the intro and the header.
- **Motion system** (`src/lib/motion.ts`, `src/styles/motion.css`): content rises out of soft focus as it
  scrolls into view (applied automatically on every page), headlines rise line by line, pages fade in on
  navigation, and a thin reading-progress line runs along the top. Everything respects `prefers-reduced-motion`
  and stays visible in the prerendered HTML.
- **Homepage** (`src/views/HomePage.tsx`, `src/components/home/`, `src/styles/home.css`): the platform section
  (`PlatformStory.tsx`) is an auto-playing showcase of the nine modules: each stays for 7 seconds, visitors can click
  any module name, step with the arrows or pause, and it pauses on hover, focus, when off-screen and with reduced
  motion.

## Routes

`/` · `/platform` · `/platform/{capsmart, policy-compliance, edusmart, mdmanager, document-vault, provider-portal,
event-manager, integrity-monitoring, contract-manager}` · `/solutions` ·
`/solutions/{medical-staff-offices, hospitals-health-systems, provider-management-organizations}` · `/integrations` ·
`/resources` · `/resources/faqs` · `/resources/{6 articles}` · `/about` · `/request-demo` · 404.
`/compare` exists but is hidden while `SHOW_COMPARE = false` in `src/config/site.ts` (not linked, not in the
sitemap, `noindex`).

## Still to connect

- **Demo form:** GitHub Pages only serves files, so submissions need an outside service. Set
  `DEMO_REQUEST_ENDPOINT` in `src/config/site.ts` to a form endpoint (Formspree, HubSpot, or a Google Apps
  Script web app). The form POSTs JSON `{ name, email, organization, role, interest, message }`. Until then it
  validates and tells the visitor plainly that nothing was sent.
- **Fonts:** Satoshi loads from Fontshare (as on hapicare.com).
