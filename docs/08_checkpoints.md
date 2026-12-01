# 08 — Checkpoints

| # | Checkpoint | Status | What was delivered | Evidence |
| --- | --- | --- | --- | --- |
| 01 | Requirements | Done | Audience, goals, scope, risks, two-iteration backlog; `requirements.csv` (10 FR, 8 NFR, 8 US + AC); content/privacy classification | `docs/01_requirements.md`, `docs/requirements.csv`, `docs/02_content_privacy.md`, `ai/exchange-01.md` |
| 02 | Design | Done | Sitemap, desktop/mobile wireframes, sequence + component UML, architecture, navigation, language switching, data storage, design decisions with trade-offs, reused components | `docs/03_design.md`, `docs/diagrams/*.mmd` |
| 03 | Implementation | Done | Trilingual static site (semantic HTML, CSS, vanilla JS), i18n dictionary + engine, all `data-section`/`data-testid` hooks, self-made SVG; first output archived | `src/`, `docs/evidence/first_output_index.html.txt`, `ai/exchange-02.md` |
| 04 | Testing | Done | 22 automated browser checks (puppeteer-core), `tests.csv` (26 rows, each AC covered), manual tests, defect log; 22/22 PASS | `tools/test_site.cjs`, `docs/tests.csv`, `docs/04_testing.md`, `docs/evidence/test_results.json`, `ai/exchange-03.md`, `ai/exchange-04.md`, `ai/exchange-05.md` |
| 05 | Launch | Done | Independent agent review applied (a11y, privacy wording, test hardening); deployed to production on the owner's server (nginx, HTTPS) at tsis.systeam.kz; pre-push scan clean; release tagged `v1.0` | `docs/05_ai_review.md`, `docs/06_deployment.md`, `ai/exchange-06.md`, `submission/` |

## Commit trail (checkpoint → commit)

- 01 Requirements → `docs: requirements, content/privacy inventory, planning exchange (checkpoint 01)`
- 02 Design → `docs: design (sitemap, wireframes, UML, decisions) + diagram sources (checkpoint 02)`
- 03 Implementation → `feat: trilingual portfolio site … (checkpoint 03)`
- 04 Testing → `test: automated browser suite …`, `refactor: anchor scroll-margin …`
- 05 Launch → `review: apply independent-agent findings …`, plus the submission/deploy commit and the `v1.0` tag.

## Outstanding (owner)

See the TODO list in `README.md` and `docs/02_content_privacy.md` §6: billion-figure wording,
hobbies confirmation, group number, and the with-another-person usability test (T22). Hosting is
already done — the site is in production on the owner's server at https://tsis.systeam.kz
(`docs/06_deployment.md`), so there is no InfinityFree upload or `site_url` update pending.
