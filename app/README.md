# Nix Portfolio

The portfolio for Nix (video editor & thumbnail designer for Minecraft creators) — a Vite + React + Tailwind CSS v4 single-page site deployed to GitHub Pages at <https://nixthevixen.art/>.

## Run

```bash
cd app
npm install
npm run dev      # start dev server (reachable over LAN / Radmin VPN)
npm run build    # production build
npm run lint     # lint
```

The dev server listens on all interfaces (`server.host` in `vite.config.js`), so after `npm run dev` on the host other devices on the same network / Radmin VPN can open `http://<host-radmin-ip>:5173/`.

## Structure

- `index.html` — document shell with title, description, canonical, Open Graph/Twitter tags, JSON-LD and a `<noscript>` fallback
- `src/main.jsx` — app entry
- `src/App.jsx` — renders `Portfolio`
- `src/pages/Portfolio.jsx` — assembles the sections inside `<main>`
- `src/components/`
  - `Navbar.jsx` — sticky nav + logo + Hire Me + keyboard-accessible Process/About dialogs
  - `Hero.jsx` — hero with accessible typing headline and 3D profile card
  - `FeaturedReels.jsx` — reels section with manually maintained view/like counts
  - `ReelCard.jsx` — 9:16 reel card; media mounts when scrolled into view and autoplays muted (poster + play button under reduced motion)
  - `Thumbnails.jsx` — clickable 2×2 thumbnail gallery with lightbox + fullscreen preview
  - `CTA.jsx` — call-to-action section with booking, YTJobs and email links
  - `Footer.jsx` — footer with social links
  - `Modal.jsx` — focus-trapped, labelled dialog (panel and media variants)
  - `Snowflakes.jsx`, `CustomCursor.jsx` — ambient effects (skipped/reduced for motion/pointer preferences)
  - `PawIcon.jsx`, `VideoIcon.jsx` — inline SVG icons
- `src/lib/scroll.js` — bezier smooth scrolling helper
- `src/index.css` — Tailwind import, design tokens (`@theme`), keyframes, base + cursor rules
- `src/assets/` — optimized WebP images (avatar, reel posters, responsive thumbnails) and the re-encoded reel MP4
- `public/` — `favicon.svg`, `og-image.png`, `robots.txt`, `sitemap.xml`, `CNAME`

Components are styled with Tailwind CSS v4 utilities (via `@tailwindcss/vite`). Design tokens (colors, fonts, shadows, animations, extra breakpoints) live in `@theme` in `index.css`.

## Notes

- Below-the-fold media is lazy: reel iframes/MP4 only mount when their card reaches the viewport, and the MP4 has no audio track.
- `prefers-reduced-motion` disables snow, the typing loop, 3D tilt, and reel autoplay (posters show a Play button instead).
- Reel stats are static values in `src/components/FeaturedReels.jsx`; update them there when counts change.
