# 04 — Testing

## 1. Automated checks

A headless-Chrome harness (`tools/test_site.cjs`, puppeteer-core driving
`/usr/bin/google-chrome-stable`) serves `src/` over `http://127.0.0.1` and runs 22 checks
covering every acceptance criterion. Machine-readable output:
`docs/evidence/test_results.json`.

Run (locally against `src/`, or against the live production host):

```
node tools/test_site.cjs                                   # serves src/ locally
TARGET_URL=https://tsis.systeam.kz node tools/test_site.cjs  # tests the live site
```

**Result: 22 / 22 PASS, 0 FAIL** (2026-12-01). The recorded run in
`docs/evidence/test_results.json` was executed **against the live production site
https://tsis.systeam.kz** (not a local copy); the broken-link check (T18) verifies each internal
link over HTTP on the live host. Four checks (T23–T26) and two stronger
assertions (T03, T13) were added after the independent review — see `05_ai_review.md`.
T23 (invalid-storage fallback → FR-03), T24 (dictionary key parity → NFR-05), T25 (every DOM
i18n key present in all languages → FR-01) and T26 (no element overflows the viewport at 375 px,
measured directly rather than via `scrollWidth` → NFR-01) close the traceability gaps the review
raised. The checks map to requirements in `tests.csv`
(`test_id → ac_id`). Every acceptance criterion in `requirements.csv` is exercised by at least one
test:

| Area | Tests |
| --- | --- |
| Language buttons / switch / persistence | T01, T02, T03, T04, T11, T16 |
| Content sections (`data-section`) | T05, T16 |
| Metadata (charset, viewport, title) | T06 |
| Images have `alt` | T07 |
| HTTPS-only, no broken links | T08, T18 |
| Projects (≥5 cards, HTTPS) | T09 |
| Contact (email + GitHub, no phone) | T10 |
| Education content | T12 |
| Reduced motion | T13 |
| No 375 px horizontal scroll | T14 |
| Mobile menu | T15 |
| Privacy page | T16, T17 |

## 2. Manual testing

- **T19 — Kazakh quality (done):** every kk string was read for natural wording; no machine
  artefacts. Evidence: `docs/evidence/desktop-home-kk.png`.
- **T20 — external links (done):** each external link checked with `curl`. Status below.
- **T21 — secret scan (done at deploy):** repository scanned before push; no secrets or private
  data. See `06_deployment.md`.
- **T22 — usability test with another person (owner to conduct):** a short test where another
  person, on their own phone, switches language and finds the projects and contact. **This was
  not fabricated; the owner runs it and records the result.** Marked `PENDING` in `tests.csv`.

### External link check (T20)

| URL | HTTP | Used as |
| --- | --- | --- |
| https://systeam.kz | 200 | Jauynger card (Muqan Systems) |
| https://toqsan.kz | 200 | TOQSAN.KZ card |
| https://github.com/Abekemyn/SumrakTrading-Laravel | 200 | SumrakTrading card |
| https://github.com/Abekemyn/natively-codex-stt-patch | 200 | open-source card |
| https://github.com/Abekemyn | 200 | profile card + contact |
| https://orta.study, https://qadam.kz, https://takhet.kz, https://jauynger.kz | no response from build host | **not linked** (named in prose only) |
| https://edulab.kz | 200 but ownership unverified | **not linked** (named in prose only) |

## 3. Defects found and fixed

| # | Defect | How found | Fix | Commit |
| --- | --- | --- | --- | --- |
| D-1 | CSS `--accent` custom property had a typo (`#3b4 fd8`, a space) producing an invalid colour. | Manual code review before testing. | Corrected to `#3b4fd8`. | implementation commit |
| D-2 | Four project links pointed to domains that did not resolve, and one to an unverified domain — a broken/false-link risk. | Link verification with `curl` (T20). | Linked only verified, owner-attributable URLs; moved the rest to a non-linked "other work" line. | implementation commit |

After both fixes the automated suite was green (18/18). No failing automated test remained.

## 4. Security & robustness

- **HTTPS:** all external links are HTTPS; no `http://` assets (T08). The preview and production
  hosts serve over TLS.
- **Input validation:** the site takes no user input and has no form or back end, so there is no
  injection surface. The only stored value is the language code, validated against an allowlist
  (`["kk","ru","en"]`) in `app.js` before use.
- **Secrets:** none in the repo; pre-push scan documented in `06_deployment.md`.
- **Resilience / fallback:** `localStorage` access is wrapped in `try/catch`, so the site works in
  private mode or with storage blocked; with JavaScript disabled, the default-language (Russian)
  content is still present in the HTML.
- **Backup:** source is version-controlled in Git and mirrored to the public GitHub repository; the
  release is tagged `v1.0`.
