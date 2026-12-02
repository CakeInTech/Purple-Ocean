# Purple Ocean — purpleocean.us

Corporate site for **Purple Ocean FZE**: ERP, E-Gov and custom software, the Edqio school platform (co-developed with Daad Consulting), and global sourcing from the UAE.

Built with Next.js (App Router), Tailwind CSS v4, Motion and [Aceternity UI](https://ui.aceternity.com) components.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

## Where things live

| Path | What |
| --- | --- |
| `src/content/site.ts` | All copy: services, Edqio, routes, founder. Edit text here. |
| `src/content/depth.ts` | The five "depth" sections and their dye colours. |
| `src/components/site/` | Page sections (hero, services, Edqio, network, contact, footer). |
| `src/components/ui/` | Aceternity UI components, restyled for this site. |
| `src/app/globals.css` | Colour tokens, fonts, texture, focus and selection styles. |
| `PRODUCT.md` | Product brief used by the impeccable design skill. |

## Adding Aceternity components

`ui.shadcn.com` may be unreachable in some environments, so this repo ships a small installer that reads the Aceternity registry directly:

```bash
NODE_USE_ENV_PROXY=1 node scripts/aceternity-add.mjs bento-grid timeline
# Pro blocks: export ACETERNITY_API_KEY first (never commit it)
```

## Content still to supply

- Founder photo and confirmed bio for A. Yusuf (`src/content/site.ts`).
- Phone number and office address, if they should be public.
- Logo / favicon files.
- Real client names, case studies or testimonials (none are shown; none were invented).
