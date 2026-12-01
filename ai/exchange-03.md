---
id: exchange-03
date: 2026-12-01
tool: Claude Code
model: Claude Opus 4.8
stage: testing
---

## Prompt summary

Write an automated acceptance-test harness that drives the real site in a browser and checks every
acceptance criterion, then produce `tests.csv` and the testing report.

## Exact prompt

> Create a headless-Chrome test (puppeteer-core + the system Chrome) that serves `src/` locally and
> verifies: the three language buttons and their `data-testid`s; switching to kk/ru/en updates
> `html lang`, content and title; language persists across reload; all required `data-section`
> blocks exist on home and `privacy` on the privacy page; charset/viewport/title; every `<img>` has
> `alt`; no `http://` assets; no broken internal links; ≥5 project cards with HTTPS links; contact
> has email + GitHub and no phone; language buttons have accessible names; education shows KBTU +
> Information Systems + student id; reduced-motion keeps content visible; no horizontal scroll at
> 375 px; the mobile menu toggles. Emit JSON results and save desktop + mobile + Kazakh screenshots.
> Then write `tests.csv` (≥12 tests, each AC covered, PASS/FAIL) and `04_testing.md`.

## Complete response

- `tools/test_site.cjs` — 18 checks (T01–T18), JSON output, three screenshots.
- First run output captured to `docs/evidence/test_results.json`: **18/18 PASS**.
- `docs/tests.csv` — 22 rows (18 automated + 4 manual, one of which is the owner usability test).
- `docs/04_testing.md` — summary, manual tests, defect log, security/robustness notes.

## Output used

All of it. The harness is re-runnable and is the evidence source cited by `tests.csv`.

## Problems found

- The harness initially tagged the image-`alt` check with the wrong acceptance id (`AC-06a` instead
  of `NFR-03`). Corrected and re-ran so the evidence JSON matches `tests.csv`.
- Because the harness reuses one browser origin, `localStorage` carried the last-selected language
  into the final screenshot (it rendered English). This is not a site bug — it actually confirms
  persistence (T03) — and is noted so the screenshot language is not mistaken for a default.

## Changes made

- Fixed the T07 acceptance id and re-ran the suite (still 18/18).

## Verification sources

- `docs/evidence/test_results.json` (fresh run), the three screenshots in `docs/evidence/`.
- `curl` status codes for external links (recorded in `04_testing.md`).
