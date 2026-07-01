# AGENTS.md

Overview of this codebase for AI agents and developers working on it.

## What this is

A single-page ordering site for Maltiti's Gourmet, a restaurant in Vittin, Tamale (Ghana). Visitors browse a categorized menu, build a cart, and check out by sending the order as a pre-filled WhatsApp message — there is no payment processing or account system.

## Tech stack

- TanStack Start (React 19, file-based routing via TanStack Router)
- Vite 7 for build/dev
- Tailwind CSS 4 (imported in `src/styles.css`), plus a large block of hand-written CSS ported from the original design mockup — most of the UI relies on the custom classes, not Tailwind utilities
- Deployed on Netlify

## Directory structure

```
public/
  favicon.ico
  manifest.webmanifest   # PWA manifest so the site can be "added to home screen" as an app-like shortcut
src/
  components/
    Logo.tsx             # LogoSymbolDefs (SVG <symbol> def, render once) + LogoMark (SVG <use>, render anywhere)
  data/
    menu.ts               # Menu categories/dishes/prices (SAMPLE DATA — see below) and the WhatsApp number
  routes/
    __root.tsx            # Root HTML shell, fonts, page metadata
    index.tsx             # The entire site: hero, about, menu, how-it-works, footer, cart drawer
  router.tsx
  styles.css
```

There is intentionally only one route (`/`) — this is a single-page site, not a multi-page app.

## Non-obvious decisions

- **Menu data is a placeholder.** `src/data/menu.ts` contains sample dish names and prices arranged from 40 GHS upward, ported directly from the original mockup. Replace with the real menu before this goes live — a banner on the page (`.menu-note`) reminds visitors of this until it's fixed.
- **Checkout is WhatsApp, not a payment gateway.** The cart lives in React state (`src/routes/index.tsx`) and "sending" an order just builds a formatted text message and opens `https://wa.me/<number>?text=...`. There is no server-side order storage — if persistent order history is ever needed, add a Netlify Database table rather than keeping it in memory.
- **"App" = installable PWA, not a native app.** `public/manifest.webmanifest` plus the `theme-color`/manifest link in `__root.tsx` let mobile users "Add to Home Screen" for an app-like icon and standalone window. This is not a native iOS/Android binary — building one would require a separate React Native/Flutter project reusing the same menu data and WhatsApp checkout flow.
- **WhatsApp number** lives in one place: `WHATSAPP_NUMBER` in `src/data/menu.ts`. Update it there, not inline in JSX.

## Development commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
```
