# Helios Craft Solar

Marketing site for Helios Craft Solar. Next.js (App Router), TypeScript, and Tailwind CSS.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run build` | Builds for production |
| `npm run start` | Serves the production build |
| `npm run lint` | Runs ESLint |
| `npm run typecheck` | Runs TypeScript |

## Where things are

- `app/` holds the layout, the home page, global styles, and the favicon.
- `components/sections/` holds one component or folder per section of the home page.
- `components/layout/` holds the header, footer, and preloader.
- `components/quote/` holds the quote request drawer.
- `components/ui/` holds shared pieces such as dialogs, icons, and photos.
- `lib/` holds content (`projects.ts`, `faqs.ts`, `process-steps.ts`, `site.ts`) and the calculator math (`estimate.ts`).

## Before launch

Two forms are demos and send nothing:

- Quote request: replace the body of `submitQuote` in `lib/quote.ts`.
- Newsletter: connect a mailing list in `components/layout/newsletter-form.tsx`.

## Deploy

Push to GitHub, then import the repository in Vercel. The defaults work and there are no environment variables.
