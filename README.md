# wallaceralak.co.ke

Portfolio and business site for Wallace Ralak, full-stack software engineer in Mombasa, Kenya.
Concept: **cargo manifest meets cinematic title sequence**. Seven sections are seven legs of one journey out of Mombasa.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **GSAP + ScrollTrigger** and **Lenis**. Deployed on Vercel.

## Run locally

```bash
npm install
npm run dev
```

## Where things are

| Path | What it holds |
| --- | --- |
| `lib/data.ts` | All content: offers, projects (and their case studies), products, sites, itinerary, proof, contact |
| `lib/animations.ts` | GSAP setup, reduced-motion queries, the preloader → hero handshake |
| `app/page.tsx` | Home: hero, marquee, origin/route map, services, work, manifest, itinerary, contact |
| `app/work/[slug]` | One case-study page per project in `lib/data.ts` |
| `app/template.tsx` | Page transition (orange wipe) on every route change |
| `app/fonts` | Self-hosted Instrument Serif and JetBrains Mono (both SIL Open Font License) |
| `components/sections` | Page sections plus `Chrome` (header, menu, leg counter, clock, progress) and `Preloader` |
| `components/ui` | Cursor, magnetic button, scramble text, marquee, clock, copy-email, waybill cover |
| `hooks` | `useLenis`, `useMagnetic`, `useCursor` |

## Common edits

- **Add a project:** add an entry to `projects` in `lib/data.ts`. It appears in Live work and gets its own `/work/<slug>` page and sitemap entry.
- **Add real screenshots:** projects currently use a generated waybill cover (`components/ui/ShipmentCover.tsx`). Put images in `public/work/` and swap the cover for `next/image`.
- **Theme per section:** each section sets `data-theme="dark" | "light" | "signal"` and `data-leg="Name"`; `Chrome` switches the page colours and leg counter as you scroll.
- **Motion:** everything non-essential runs inside `gsap.matchMedia()` with `prefers-reduced-motion: no-preference`; with reduced motion the site is static and fully readable.
