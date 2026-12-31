# Ben Okwulu: portfolio

A personal software engineering portfolio: one long home page (hero, about, expertise, projects, journey, contact) and a case study for each of eight projects.

Built with Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4 and Motion. Every page is prerendered at build time.

## Run it locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev          # http://localhost:3000
```

To run a production build:

```bash
npm run build
npm start
```

`npm run lint` runs ESLint. `npx tsc --noEmit` type-checks the project.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/content/` | All the copy and data: `site.ts` (name, role, contact, nav), `projects.ts` (the eight case studies), `expertise.ts` (the skills matrix), `journey.ts` (the timeline). |
| `src/assets/` | Photos, project screenshots and stills, and the fonts used for social cards. |
| `src/app/` | Routes, metadata, `sitemap.ts`, `robots.ts`, `manifest.ts` and the Open Graph images. |
| `src/components/` | Sections, project visuals, the hero canvas and the UI primitives. |
| `scripts/` | Playwright scripts: screenshot capture (`capture-*.mjs`), visual review (`review.mjs`), accessibility checks (`a11y.mjs`) and interaction tests (`interactions.mjs`). |

Most edits are content edits in `src/content/`: the pages render from those files.

### Adding a profile link later

Add it to `contact.profiles` in `src/content/site.ts`. The contact section, the footer and the search-engine data (`sameAs`) all read from that list. A new kind of profile also needs its icon in `src/components/sections/Contact.tsx`.

## Checks

With a production server running on port 3100 (`npx next start -p 3100`):

```bash
node scripts/a11y.mjs http://localhost:3100
node scripts/interactions.mjs http://localhost:3100
```

`a11y.mjs` runs axe (WCAG 2.2 A and AA rules) on every page, both with normal motion and with reduced motion. It also checks every internal link and image. Set `THEME=light` for the light theme and `VIEWPORT=390x844` for a phone.

`interactions.mjs` drives the project stage, the previews, the agent diagram, the evidence map and the case-study navigation in a real browser, from 320px to desktop. `ONLY=stage` runs the tests whose name contains "stage".

## Deploying to Vercel

1. Push the project to a GitHub repository. A private one is fine.
2. In Vercel, choose **Add New → Project** and import the repository. The defaults are correct: framework Next.js, build command `next build`.
3. Under **Environment Variables**, set `NEXT_PUBLIC_SITE_URL` to the final address, such as `https://benokwulu.com`. Do not add a trailing slash.
   - The canonical URLs, sitemap, robots file and social-card links are all built from this value.
   - If it is not set, Vercel's production domain is used instead.
4. Deploy. To use a custom domain, add it under **Settings → Domains**, update `NEXT_PUBLIC_SITE_URL` to match, and redeploy.

## Content notes

- **Screenshots.** The project screenshots are real.
  - Triax website: captured from the live site.
  - Cent Mira: captured from the live store with `scripts/capture-centmira.mjs`; the back-office screens need the owner's sign-in, passed in environment variables and never stored.
  - Tech Shop: captured from the live demo with `scripts/capture-techshop.mjs` (visitor pages and the read-only admin viewer).
  - Studio: frames rendered by the studio's own engine.
  - Chronos and the Human Nature Simulator: captured from the live apps with `scripts/capture-chronos.mjs` and `scripts/capture-hns.mjs`.
- **The simulator's relationship map.** `capture-hns.mjs` founds a society from a named seed in the live app and saves its state at five days; `scripts/build-society.mjs <capture-dir>` turns those saves into `src/content/society.generated.json`. The people, ties and figures are the simulator's own.
- **Claims.** Figures quoted in the case studies come from the source repositories, such as test counts, evaluation results and performance measurements.
- **Private code.** Private repositories are described but not linked.
- **Fonts.** The social-card fonts (Fraunces, JetBrains Mono) are under the SIL Open Font License; the licence files are in `src/assets/og/`.
