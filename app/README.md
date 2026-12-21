# Nix Portfolio

Static portfolio for Nix (NixTheVixen) — Minecraft video editor & thumbnail designer. Built with **Astro (static site generation) + React components + Tailwind CSS v4**, deployed to GitHub Pages at <https://nixthevixen.art/>.

## Run

```bash
cd app
npm install
npm run dev      # Astro dev server at http://localhost:5173 (all interfaces)
npm run build    # static build -> app/dist
npm run preview  # preview the production build
npm run lint     # oxlint
```

The dev server listens on all interfaces, so other devices on the same network / Radmin VPN can open `http://<host-radmin-ip>:5173/`.

## Environment / secrets

- `VITE_YT_API_KEY` — YouTube Data API v3 key used for the live view/like counts on the two YouTube reels (fetched client-side, re-polled every 5 minutes).
  - Local dev: put it in `app/.env.local` (gitignored).
  - Production: add it as the GitHub Actions secret `VITE_YT_API_KEY`; the deploy workflow injects it at build time.
  - Because it is a static site the key is visible in the bundle: restrict it in Google Cloud to the **YouTube Data API v3** and to the HTTP referrers `http://localhost:5173/*` and `https://nixthevixen.art/*` (add `https://www.nixthevixen.art/*` if you use the www host).
  - Without a working key the site quietly shows the fallback counts (46.7K / 1.2K and 18K / 1.1K). Reel 2 is manual and always shows `650K+` / `34K+`.

## Analytics

- GA4 (`G-P1MFZPMFMJ`) via `gtag.js` and Google Tag Manager (`GTM-MXQW5Q4C`) are loaded in `src/layouts/Layout.astro`.
- `src/lib/analytics.js` sends GA4 events: `ytjobs_click`, `contact_open`, `email_click`, `discord_click`, `instagram_click`, `youtube_click`, `work_scroll`, `services_scroll`, `faq_jump`, `faq_open`.
- If your GTM container also fires a GA4 configuration tag for the same measurement ID, remove one of the two to avoid double counting.

## Structure

- `astro.config.mjs` — Astro config (static output, React integration, Tailwind v4 Vite plugin, dev port 5173, `VITE_`/`PUBLIC_` env prefix)
- `src/pages/index.astro` — the single static page; renders `<Portfolio client:load />`
- `src/layouts/Layout.astro` — document head (title, description, canonical, Open Graph/Twitter tags, JSON-LD for `ProfessionalService` + `FAQPage` from `src/data/faqs.js`), GA4 + GTM scripts, `<noscript>` fallback
- `src/components/`
  - `Portfolio.jsx` — root client island assembling the page inside `<main>`
  - `Navbar.jsx` — sticky nav + logo + Hire Me + keyboard-accessible Process/About dialogs
  - `Hero.jsx` — keyword H1 ("Minecraft Thumbnail Maker for Creators Who Want Clicks") with the animated phrase as a small kicker above it; 3D profile card
  - `FeaturedReels.jsx` — reels data (manual + live YouTube counts) and section
  - `ReelCard.jsx` — 9:16 reel card; media mounts when scrolled into view and autoplays muted; posters + Play button under reduced motion
  - `Thumbnails.jsx` — clickable 2×2 thumbnail gallery with lightbox + fullscreen preview; descriptions live in `alt` only (no visible titles)
  - `Services.jsx` — Minecraft Thumbnails ($5) and Shorts/Reels Editing ($15) pricing/service cards
  - `FAQ.jsx` — separate Reels FAQ and Thumbnails FAQ accordions (native `<details>`), driven by `src/data/faqs.js`
  - `CTA.jsx` — call-to-action with **Contact Me** modal (YTJobs, Email, Discord, Instagram handles + links) and Work With Me → YTJobs
  - `Footer.jsx` + `SocialIcons.jsx` — Discord, YouTube, Instagram links (no X/Twitter)
  - `Modal.jsx` — focus-trapped, labelled dialog (panel and media variants, 44px hit-area buttons)
  - `Snowflakes.jsx`, `CustomCursor.jsx` — ambient effects (disabled/reduced for motion and touch preferences)
  - `PawIcon.jsx`, `VideoIcon.jsx` — inline SVG icons
- `src/data/site.js` — site URLs, contact handles, analytics IDs
- `src/data/faqs.js` — FAQ content shared by the FAQ accordions and FAQPage JSON-LD
- `src/lib/` — analytics helper, bezier smooth scrolling, YouTube stats fetcher
- `src/index.css` — Tailwind import, design tokens (`@theme`), keyframes, base + cursor rules
- `src/assets/` — optimized WebP images (avatar, reel posters, responsive thumbnails) and the re-encoded reel MP4
- `public/` — `favicon.svg`, `og-image.png`, `robots.txt`, `sitemap.xml`, `CNAME`

## Notes

- `npm run build` outputs a fully static `dist/` with the page content, links, services, FAQs and metadata in the HTML before JavaScript runs.
- Below-the-fold reel media is lazy: iframes/MP4 only mount when their card reaches the viewport; the MP4 has no audio track.
- `prefers-reduced-motion` disables snow, the typing kicker, 3D tilt, and reel autoplay (posters show a Play button instead).
- Alt texts for the reels and thumbnails are descriptive; there are no visible captions/titles on the gallery.
