# KEKAMA: marketing homepage

Static Astro site · Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis · three.js (hero only).

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview
```

## Structure

- `src/pages/index.astro`: page composition (11 sections)
- `src/components/`: one component per section; `previews/` holds the KVision, KChat and KInsight illustrative UIs; `ui/` holds Logo and the icon set
- `src/scripts/hero-core.ts`: live 3D optical core (lazy-loaded, pauses off-screen, still frame under reduced motion)
- `src/scripts/motion.ts`: Lenis, reveals, KInsight chart, KVision × KChat demo sequence
- `src/styles/global.css`: design tokens (`@theme`) and shared component classes
- `src/data/site.ts`: contact, social and CTA target (all `null` until confirmed)
- `design.md`: design system (tokens + rules); `PRODUCT.md`: product facts and constraints

## Waiting on KEKAMA

| Item | Where |
|---|---|
| Official logo (SVG) | `src/components/ui/Logo.astro`, `public/favicon.svg` |
| Email, phone, office address, social URLs | `src/data/site.ts` |
| "Talk to Our Team" destination (contact page or mailto) | `site.contactHref` in `src/data/site.ts` |
| IKN and PT BA project imagery | `projects` array in `src/components/Projects.astro` (add `image` + `alt`) |
| Approved partner logos (monochrome SVG) | `categories[].logos` in `src/components/Partnerships.astro` |
| Product pages for "Learn More" links (currently point to #contact) | `src/components/Ecosystem.astro` |
| Company-owned photography (current images: Unsplash, see `public/images/CREDITS.md`) | `public/images/` |

All product interfaces on the page are labeled illustrative demonstrations. No metrics, customers, partners or contact details have been invented.
