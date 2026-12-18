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

## Interactive simulations

All eight simulation pages use client-side SVG models. Sliders change the model inputs; **Play · model**
animates the dynamic processes. Each card shows the teaching formula and its limits. The constants
(0.9 telomere shortening per division, 1.2 repair-to-risk factor, 1.5 stress-to-risk factor, and
the sigmoid scale) are illustrative teaching scales, not empirical clinical constants.

## Phase 3 research operations

The research pipeline prepares candidates and a clinical-trial snapshot; the scheduled workflow
can auto-approve and deploy them (see below).

```bash
python3 scripts/research_pipeline.py --max-candidates 15 --max-trials 12
python3 scripts/review.py list
python3 scripts/review.py approve <candidate-id> --note "reviewed"
python3 scripts/review.py reject <candidate-id> --note "not relevant"
```

The pipeline pulls Europe PMC metadata/abstracts and ClinicalTrials.gov records, strips HTML,
deduplicates by DOI/PMID/title, creates extractive summaries (or marks metadata-only items), and
writes `src/data/phase3_candidates.json`, `phase3_review_queue.json`, `phase3_trials.json`,
`phase3_approved.json`, and `phase3_digest.json`. If a fresh fetch returns no candidates while an
existing queue exists, the pipeline preserves the previous queue and records the source outage
instead of emptying it. Approval records move candidates into the digest; the scheduled workflow
auto-approves new pending candidates as requested. Trial records are registry snapshots, not recommendations.

`.github/workflows/research-pipeline.yml` runs daily and on manual dispatch, auto-approves every
pending candidate, commits the approved records, and deploys the site. This is the automatic mode
you requested; it is intentionally broad. If you later need human review for new items, change the
workflow to stop after `review.py list` or filter by source type before approval.

Pages: `/research-ops/`, `/digest/`, `/admin/review/` (noindex), and `/trials/` (registry snapshot plus
local notes).

## Phase 4: AI tutor, personalized learning, advanced research tools

- `/tutor/` is a retrieval-grounded conversational tutor. It scores lessons, encyclopedia terms,
  and research notes against the question, returns a short grounded summary, shows source links
  and evidence labels, and refuses personalized medical advice. It uses the site's content only;
  it is not an external-language-model endpoint and does not invent claims.
- `/dashboard/` has a three-question diagnostic (goal + experience), stores the selected profile in
  `localStorage`, recommends a learning path, shows path progress, and marks the first incomplete
  lesson as the next step. `/learn/[slug]/` includes a local "mark lesson complete" control that
  writes the same progress key. Clearing browser data resets progress.
- `/research-tools/` filters research records by text, evidence level, and topic; shows a record
  comparison, an evidence-field checklist, a plain-text citation draft, and a CSV export. It does
  not invent DOIs or publication metadata; verify citations before formal use.

No accounts or server-side learner profiles are used. Progress and the selected path are local to
the browser.