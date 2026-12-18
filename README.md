# AETHER® — AI Engineering Studio (Design Concept 02)

Dark cinematic marketing website built with **Astro 5** and **Tailwind CSS 4**.
This is the alternative direction to the LATENT® editorial concept: obsidian black,
cyan to violet aurora, glass bento grid, centered hero, interactive system explorer.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:4321

## Build

```bash
npm run build
```

Deploy `dist/` to Vercel, Netlify, or Cloudflare Pages.

## Where to edit

| What | File |
|---|---|
| Metrics, system tabs, process, pricing, FAQ, stack | `src/data/site.ts` |
| Homepage sections and copy | `src/pages/index.astro` |
| Colors and fonts | `src/styles/global.css` (`@theme` block) |
| Nav / footer | `src/components/` |
| Images | `public/images/` |

## Before launch

- [ ] Replace placeholder brand, metrics, testimonial, and pricing with real numbers
- [ ] Wire the enquiry form to Formspree, Resend, or your CRM (search `DEMO FORM`)
- [ ] Update `site` in `astro.config.mjs` and contact email
- [ ] Add analytics in `src/layouts/Layout.astro`
