# 05 — AI Review

An **independent** review was run by a separate agent (not the one that wrote the code), tasked to
read the site and docs and report concrete findings. It produced 42 entries and itself withdrew 3
as non-issues (R12, R36, R39). Each remaining finding was then **verified by hand** before any
decision. The suite was re-run after changes (22/22 PASS).

Decisions below meet the rubric: multiple **accepted**, at least one **corrected** (accepted the
problem, fixed it differently), and **rejected** items with reasons.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R16 | Nav `aria-label="Main"` is hardcoded English on ru/kk pages; bind it to i18n | **Accepted** | Real untranslated UI text in a landmark name | `nav.label` added (kk/ru/en) in `src/assets/i18n.js`; `aria-label` bound in `src/index.html` & `src/privacy.html` |
| R10 | Mobile menu can't be closed by Escape and stays open when widened past the breakpoint | **Accepted** | Genuine keyboard-a11y gap | `initMenu` in `src/assets/app.js` (Escape closes + returns focus; `matchMedia` reset) |
| R27 | No visible focus style on menu button, nav links, brand, footer links | **Accepted** | Keyboard users need a consistent focus ring | shared `:focus-visible` rule in `src/assets/style.css` |
| R13 | Section kickers duplicate the heading → screen readers read it twice | **Accepted** | Real redundancy for AT | `aria-hidden="true"` on the six duplicate kickers + the privacy kicker |
| R25 | `color-mix`/`backdrop-filter` have no fallback; old browsers get a transparent sticky bar | **Accepted** | Robustness on older browsers | plain `background: var(--paper)` fallback before `color-mix` in `style.css` |
| R32 | Privacy text ("never stored anywhere") is broader than the site can guarantee (host logs) | **Accepted** | Accuracy of a privacy claim matters | narrowed `privacy.p3` in all three languages in `i18n.js` |
| R1 | T13 would pass even if the reduced-motion rule were deleted | **Accepted** | Weak assertion | T13 now asserts `animationName === "none"` under reduce; `tools/test_site.cjs`, `test_results.json` |
| R2 | T03 proves `lang=kk` but not that content is Kazakh after reload | **Accepted** | Weak assertion | T03 now also asserts nav text = "Басты"; `tools/test_site.cjs` |
| R3 | No test for i18n key parity, missing-key detection, or invalid-storage fallback | **Accepted** | Real coverage gaps | added T23 (fallback), T24 (parity), T25 (every DOM key present); `tools/test_site.cjs` |
| R37/R38 | Docs claim full AC coverage but FR-03/NFR-01/NFR-05 had no test; counts stale; `06_deployment` referenced but missing | **Accepted** | Traceability must be real | T23/T24/T26 added; `04_testing.md` counts updated to 22/22; `06_deployment.md` created |
| R22 | `overflow-x:hidden` masks overflow so T14 could pass with clipped content; remove it | **Corrected** | Removing the guard risked exposing clipping for long Kazakh strings; instead kept the guard **and** added T26 which measures every element's right edge directly, so masking can no longer hide a real overflow | `tools/test_site.cjs` T26 (vw=375 maxRight=375) |
| R20 | Auto-detect language from `navigator.language` on first visit | **Rejected** | A deterministic default (ru) keeps the initial state predictable for the automated checker; language is one click away and persists. Auto-detect adds non-determinism for no required benefit | design decision D1, `src/assets/app.js` |
| R18 | Add per-language URLs (`/kk/ /ru/ /en/`), sitemap, hreflang for SEO | **Rejected** | Contradicts the chosen single-page client-i18n architecture (decision D1) and the static InfinityFree constraint; the default language is still indexed. Out of scope for this assignment | `docs/03_design.md` §8 (D1) |
| R42 | Remove the global `window.setLang` debug hook | **Rejected** | Harmless; no security impact (input is allowlist-validated). Kept intentionally for manual verification | `src/assets/app.js` |
| R33 | Public student ID and a named minor are personal data | **Rejected (page unchanged) + escalated to owner** | The student ID is public by the assignment's design (the public repo is named `tsis01-20B030905` and `submission.json` requires it), and the mentorship of Alan Baimukhan reflects already-public reporting (bizmedia.kz) the owner authorised. Recorded as an explicit owner-confirmation TODO rather than silently removed | `docs/02_content_privacy.md` §2, §6 |

## Verification notes

- Every "Accepted"/"Corrected" change was followed by a full re-run: **22/22 PASS**
  (`docs/evidence/test_results.json`).
- The reviewer's i18n parity claim was independently confirmed by the new T24 (69 keys in each of
  kk/ru/en, identical sets).
- Findings the reviewer itself retracted (R12, R36, R39) were not counted or acted on.
