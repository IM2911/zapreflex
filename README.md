# Zapreflex

Five free browser tests for reflexes and memory: reaction time, aim, typing speed, number memory and
colour vision. Each saves your best in the browser, adds to a profile chart, and makes a score card
to share.

- Live: https://zapreflex.pages.dev
- Stack: Next.js 16 static export (`output: "export"`), Tailwind CSS 4, TypeScript, Vitest
- Hosting: Cloudflare Pages (project `zapreflex`)

## Pages

| Page | What it is |
|---|---|
| `/` | Home page, static HTML built with the taste-skill kit (`public/index.html`) |
| `/reaction-time-test`, `/aim-trainer`, `/typing-speed-test`, `/number-memory-test`, `/colour-vision-test` | The tests (`src/components/tests/*`) with how-it-works, tips and FAQ |
| `/tests` | All tests |
| `/profile` | Radar chart of your five bests and your recent runs |
| `/guides`, `/guides/[slug]` | Five sourced guides |
| `/about`, `/contact`, `/privacy-policy`, `/terms`, `/cookie-policy`, `/cookie-settings` | Trust and legal pages |

## How scores work

- All timing uses `performance.now()` in the browser. Nothing is sent to a server.
- Scoring rules live in `src/lib/scoring.ts` and are covered by `tests/scoring.test.ts`.
- Bests and the last 50 runs per test are stored in `localStorage` under `zapreflex:scores:<test>`.
- The profile's 0–100 scale is the site's own way of putting five units on one chart. It is not a
  percentile, and the page says so. The site never claims to rank you against other people.
- Reference figures are shown only where a published source gives one (typing: 52 WPM, Cambridge and
  Aalto; memory: 7 ± 2, Miller 1956). See `src/content/tests.ts`.
- The share card is drawn on a canvas (`src/components/tests/share.ts`) and shared with the Web Share
  API, or downloaded where sharing files is not supported.

## Commands

```bash
npm ci
npm run dev        # development server
npm run check      # typecheck, lint, tests, build
npm run build      # static export to out/
npm run preview    # serve out/ on http://localhost:4173
npm run deploy     # build and upload out/ to Cloudflare Pages (needs `wrangler login`)
```

## Configuration

Copy `.env.example` to `.env.local` (every value is public):

- `NEXT_PUBLIC_SITE_URL`: canonical origin (default `https://zapreflex.pages.dev`).
- `NEXT_PUBLIC_ADSENSE_CLIENT`: AdSense publisher ID; `scripts/sync-adsense.mjs` writes the tag into
  `public/index.html` and `public/ads.txt`. Empty: no ad code.
- `NEXT_PUBLIC_ADSENSE_SLOT_BELOW_TOOL`, `NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE`: optional ad units
  (under each test, inside guides). Ads never appear inside a running test.
- `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT`: Formspree endpoint for the contact form.
