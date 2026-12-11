# wallaceralak.co.ke

Business website for Wallace Ralak, full-stack software engineer in Mombasa, Kenya.

Built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS v4**. Deployed on Vercel at [wallaceralak.co.ke](https://www.wallaceralak.co.ke).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where things are

| Path | What it holds |
| --- | --- |
| `lib/data.ts` | All site content: services, projects, links, experience, contact details |
| `app/page.tsx` | The seven full-screen scenes |
| `app/layout.tsx` | Fonts (Jost) and page metadata |
| `app/globals.css` | Tailwind import, colour tokens, the light/eclipse and fade effects |
| `components/SceneEffects.tsx` | Top and bottom bars, scene counter, Nairobi clock, scroll-driven light |
| `components/Typed.tsx` | The typing line under the name |
| `components/ContactForm.tsx` | Enquiry form (opens the visitor's email app) |

To add or change a project, edit `lib/data.ts` and push: Vercel rebuilds automatically.
