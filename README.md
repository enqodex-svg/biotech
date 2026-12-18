# Biotech & Longevity

An interactive biotechnology, longevity, and aging-research education platform.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- React Three Fiber / Three for the interactive cell scene
- Static export (`output: export`) for GitHub Pages

## Run locally

```bash
npm install
npm run dev
```

Build the static site:

```bash
npm run build
```

Serve the exported site locally (includes a custom 404 page):

```bash
npm start
# http://127.0.0.1:3002/
```

## Deploy

The repository includes `.github/workflows/deploy-pages.yml`. On push to `main`, it builds
with `NEXT_BASE_PATH=/biotech` and publishes `out` to GitHub Pages.

Enable Pages with **Settings → Pages → Build and deployment → Source: GitHub Actions** if it is
not already enabled.

## Content

Content lives in `src/content/*.json` and is typed by `src/content/types.ts`. The site is
educational and does not provide personalized medical advice. Preprints are not peer-reviewed,
and no intervention is presented as proven human immortality.

## Notes

- `npm start` uses `scripts/serve.py`, a small static server that returns the exported custom
  `404.html` for missing paths. `next start` is not used because the app is statically exported.
- The interactive cell scene uses WebGL; if unavailable, the page still renders its fallback text.