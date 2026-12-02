# Purple Ocean — purpleocean.us

Corporate site for **Purple Ocean FZE**, a General Trading and IT Solutions company: ERP, E-Gov and custom software, the Edqio school platform (co-developed with Daad Consulting), and global sourcing from the UAE.

Built with Next.js (App Router), Tailwind CSS v4 and Motion, on the [Aceternity UI Pro](https://ui.aceternity.com) "Inference" landing page, rewritten for Purple Ocean with a purple accent.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # product## Where things live

| Path | What |
| --- | --- |
| `src/app/page.tsx` | The homepage: the order of sections. |
| `src/components/landing/ui.tsx` | Shared tokens (`--brand` is the purple accent), buttons, section shell. |
| `src/components/landing/hero.tsx` + `hero-visual.tsx` | Nav, headline and the four offer cards. |
| `src/components/landing/purple-landscape.tsx` | The landscape image re-rendered as a purple ordered dither. |
| `src/components/ui/dither-shader.tsx` | Aceternity UI dither component. |
| `src/components/landing/catalog.tsx` | What we build (ERP, E-Government, custom software, sourcing). |
| `src/components/landing/features.tsx` | How we deliver: discover, build, integrate, support. |
| `src/components/landing/workflows.tsx` | Interactive "connect every system" diagram. |
| `src/components/landing/developers.tsx` | Edqio showcase (exported as `Developers`). |
| `src/components/landing/network.tsx` | East-to-West map from the UAE. |
| `src/components/landing/leadership.tsx` | Founder (A. Yusuf) and the contact form (opens the visitor's email app). |
| `src/components/landing/cta.tsx`, `footer.tsx` | Closing call to action and footer. |
| `public/images/landscape.webp` | Self-hosted template image. |
| `public/brand/` | The Purple Ocean logo as SVG (on purple, white, purple-on-light), a 1600 px PNG and the app icon. |
| `src/components/brand/logo.tsx` | Logo components: stacked logo, one-line wordmark, wave icon, header lockup. |
| `scripts/build-logo.py` | Regenerates the logo vectors from Cormorant Garamond Bold (see the script header). |

All numbers inside mock screens are sample data and are labelled that way.

 |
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
- Real client names, case studies or testimonials (none are shown; none were invented).
