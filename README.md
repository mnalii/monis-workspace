# monis.rent — Workspace Builder

**Live demo:** https://monis-workspace-sigma.vercel.app/

An interactive workspace configurator for monis.rent, a Bali-based furniture rental service. Users browse desks, chairs, and accessories, see a live room preview, and proceed to checkout with a monthly price summary.

## Approach

The UI is built around a **slot system** — each product occupies a named slot (`desk`, `chair`, `monitor`, `lamp`, etc.), so selecting a new item in the same slot automatically replaces the previous one. The room preview renders SVG illustrations positioned to their real desk coordinates, giving an immediate spatial sense of the setup. State persists to `localStorage` so the configuration survives a page refresh.

The layout is a three-column desktop grid (sidebar → preview → price summary) that collapses to a single stacked column on mobile, handled entirely with Tailwind's responsive utilities.

## Tech choices

- **Next.js 15 (App Router) + TypeScript** — file-based routing, React Server Components for the checkout metadata, and strong typing across the entire data model.
- **Zustand** (with `persist` middleware) — lightweight global store with no boilerplate. Derived values like `monthlyTotal` and `selectedItems` live as store selectors rather than scattered `useEffect` calls.
- **Tailwind CSS** — utility-first styling keeps component files self-contained and makes the responsive layout trivial to express.
- **Dynamic import with `ssr: false`** for `RoomPreview` — the SVG scene doesn't need server rendering and this avoids hydration mismatches.
- **Static product data** (`src/data/products.ts`) — simple typed array keeps the catalog easy to edit without a backend dependency.

## What I'd improve with more time

- **Real product images / 3-D previews** — replace the inline SVG illustrations with high-quality photos or a proper 3-D renderer so the preview feels more tangible.
- **Backend + CMS** — move the product catalog to a headless CMS or API so pricing, availability, and descriptions can be updated without a code deploy.
- **Actual checkout flow** — wire up a payment provider (Stripe / Midtrans), delivery-date selection, and order confirmation emails.
- **Accessibility** — audit keyboard navigation and ARIA labels, especially for the interactive product cards and the room preview.
- **Tests** — unit tests for the Zustand store logic and component snapshot/interaction tests with Vitest + Testing Library.
- **Animations** — subtle entrance animations when items snap into the room preview and a polished cart-add micro-interaction would improve the tactile feel of the builder.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the builder.
