# Abubakir Yntykbayev — personal portfolio (TSIS #01)

Trilingual (Қазақша / Русский / English) personal portfolio site, built for KBTU Software
Engineering TSIS #01. Semantic HTML + hand-written CSS + vanilla JavaScript, no build step, runs as
static files on free hosting.

- **Live site:** https://tsis.systeam.kz (hosted on the owner's own server — nginx, HTTPS)
- **Student ID:** 20B030905
- **Release:** `v1.0`

## Repository layout

```
README.md  AGENTS.md  LICENSES.md  submission.json
src/                     site files (served by nginx from this folder over HTTPS)
  index.html  privacy.html  assets/{style.css,i18n.js,app.js,monogram.svg}
docs/                    requirements, design, testing, review, deployment, reflection, checkpoints
  requirements.csv  tests.csv  diagrams/  evidence/
ai/                      exchange-01..06 (planning→review), real AI collaboration logs
tools/test_site.cjs      automated browser test harness
submission/              Report.pdf, Source.txt, AI_Evidence.pdf, Demo.txt, presentation.pptx
```

## Run the tests

Needs Node and Chrome (`/usr/bin/google-chrome-stable`) with `puppeteer-core` available.

```
node tools/test_site.cjs      # serves src/ locally, drives headless Chrome
```

Expected: **22/22 PASS**. Results are written to `docs/evidence/test_results.json`.

## Deployment (own server)

Live at **https://tsis.systeam.kz**, served by nginx directly from `src/` over HTTPS
(Let's Encrypt). No server code, database, build step or upload step — update the files and nginx
serves them. The assignment's InfinityFree option was deliberately not used; see
`docs/06_deployment.md`.

## Owner TODO (hand-off)

- [ ] Decide the "one billion" wording (currency) — currently omitted (`docs/02_content_privacy.md`).
- [ ] Confirm hobbies for publication (currently shown only as professional focus).
- [ ] Fill the **group** number in `submission.json` (left empty on purpose).
- [ ] Run the **with-another-person** usability test (T22) and record the result in `tests.csv` / `docs/04_testing.md`.
- [ ] (Optional) Confirm the public **student ID** and the named mentee on the page (`docs/05_ai_review.md`, R33).

Hosting is already done: the site is live on the owner's server at https://tsis.systeam.kz
(see `docs/06_deployment.md`), so there is no InfinityFree upload or `site_url` update pending.

## AI use

AI use is fully allowed for this assignment and was used throughout; see `AGENTS.md` and `ai/`.
