# Nix Portfolio

The `Portfolio.figcraft` portfolio design, rebuilt as a componentized Vite + React app.

## Run

```bash
cd app
npm install
npm run dev      # start dev server (also reachable over LAN / Radmin VPN)
npm run build    # production build
npm run lint     # lint
```

Or run the same scripts from the repo root (`npm run dev`, `npm run build`, `npm run lint`, `npm run preview`); they forward to `app/`.

The dev server listens on all interfaces (`server.host` in `vite.config.js`), so after `npm run dev` on the host other devices on the same network / Radmin VPN can open `http://<host-radmin-ip>:5173/`.

## Structure

- `src/main.jsx` — app entry, wraps `<App />` in `BrowserRouter`
- `src/App.jsx` — routes (`/` → `Portfolio`, unknown paths redirect to `/`)
- `src/pages/Portfolio.jsx` — the home view, assembles the sections
- `src/components/`
  - `Navbar.jsx` — top nav + logo + Hire Me + Process/About modals
  - `Hero.jsx` — hero with animated headline and 3D profile card
  - `FeaturedReels.jsx` — reels section, renders `ReelCard` with live/fallback stats
  - `ReelCard.jsx` — poster-first 9:16 reel card; click to play YouTube or MP4
  - `Thumbnails.jsx` — clickable 2×2 thumbnail gallery with lightbox preview
  - `CTA.jsx` — call-to-action section
  - `Footer.jsx` — footer with social links
  - `Snowflakes.jsx`, `CustomCursor.jsx`, `Modal.jsx` — ambient and shared UI effects
  - `PawIcon.jsx`, `VideoIcon.jsx` — inline SVG icons
- `src/index.css` — Tailwind import, design tokens (`@theme`), keyframes, base styles
- `src/assets/` — profile photo, reel posters + MP4, thumbnail images

Components are styled with Tailwind CSS v4 utilities (via `@tailwindcss/vite`) to
match the `Portfolio.figcraft` design. Design tokens (colors, fonts, shadows,
animations, extra breakpoints) live in `@theme` in `index.css`; only keyframes
and the custom-cursor rules stay as plain CSS.

## Adding views

Routing is already wired with React Router. Add a page under `src/pages/` and a
`<Route>` in `src/App.jsx`. The `Navbar` links (`Work`, `Process`, `About`) are
ready to become `<Link>`s to those routes.
