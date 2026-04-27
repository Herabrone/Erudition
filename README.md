# Erudition

An interactive astronomy landing experience. Built with Vite + React 18 + TypeScript, Tailwind, Motion, R3F, and Lenis.

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Then open http://localhost:5173.

### Environment variables

| Variable | Required | Notes |
|---|---|---|
| `VITE_NASA_API_KEY` | optional | Defaults to `DEMO_KEY` (NASA APOD, rate-limited to ~30 req/hr). Get a free key at https://api.nasa.gov for production. |

The Open-Meteo APIs (weather + geocoding) require no key.

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Type-check + production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | TypeScript-only check (no emit) |

## Content

Article markdown files live in `src/content/posts/`. Cover images live in `public/images/`. See the frontmatter contract at the top of any post for the required fields.

## Project structure (top-level)

```
src/
  app/               // App composition, providers, routes
  assets/            // Imported assets (logo)
  components/
    background/      // R3F star field
    home/            // Hero, Tonight overview, Daily Discovery
    discover/        // Post grid, APOD feature
    learn/           // Learning paths
    quiz/            // Daily quiz
    location/        // Chip, modal, gate
    layout/          // Navbar, Footer, PageShell
    motion/          // RevealText, FadeInOnScroll, ParallaxLayer, MagneticButton
    shared/          // GlassCard, GradientButton, etc.
  content/posts/     // Markdown articles
  data/              // Static data (quiz bank)
  hooks/             // Data hooks (useSkyWeather, useApod, useQuizState…)
  lib/               // Pure utilities (cn, motion presets, content loader)
  pages/             // Route components
  services/          // API clients (apiClient, weather, nasa, geocoding…)
  store/             // Zustand stores
  styles/            // Global CSS
  types/             // Shared TypeScript types
  utils/             // Pure helpers
```

## Accessibility

- Honors `prefers-reduced-motion` (Lenis bypassed, animations stilled).
- Keyboard navigation supported throughout.
- Star field has CSS gradient fallback when WebGL is unavailable.
