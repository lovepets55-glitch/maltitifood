# Maltiti's Gourmet

A single-page ordering site for Maltiti's Gourmet, a restaurant in Vittin, Tamale, Ghana. Visitors browse the menu, build a cart, and check out by sending the order as a pre-filled WhatsApp message to the restaurant — no payment gateway or account required.

Built with TanStack Start (React 19 + Vite 7) and Tailwind CSS, deployed on Netlify. The site also ships a web app manifest so it can be added to a phone's home screen for an app-like experience.

**Before publishing:** the menu items and prices in `src/data/menu.ts` are placeholders — replace them with Maltiti's real menu, and confirm the WhatsApp number is correct.

## Running locally

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:3000`.

## Building

```bash
npm run build
```
