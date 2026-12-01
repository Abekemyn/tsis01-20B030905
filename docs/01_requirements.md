# 01 — Requirements

TSIS #01 · Software Engineering (KBTU) · Student ID 20B030905

## 1. Audience

| Audience | What they need from the site |
| --- | --- |
| Recruiters / potential partners | A fast, credible overview of who the owner is and what he has built, with links to real work. |
| University (course + peers) | Evidence of a disciplined engineering process for the assignment. |
| Kazakh-, Russian- and English-speaking readers | The same content in their own language, with correct, non-machine Kazakh. |
| Screen-reader / mobile users | Readable, navigable content without horizontal scrolling or missing labels. |

## 2. Goals

- Present the owner honestly in three languages (kk / ru / en).
- Link to real, public projects and GitHub, with no private data.
- Pass the automated browser checks defined for this assignment (language hooks, `data-section` blocks, metadata, `alt` text, 375 px no-scroll, HTTPS-only, no broken links).
- Deploy as plain static files on simple static hosting (served by the owner's nginx server over HTTPS).

## 3. Scope

**In scope**
- A home page with sections: `intro, education, subjects, activities, projects, plans, contact`.
- A privacy page with the `privacy` section.
- Client-side language switching with persistence.
- Original, responsive, accessible design.

**Out of scope (explicit exclusions)**
- No authentication, accounts, or user data collection (`has_auth=false`).
- No back-end, database, or server code required for core content (static hosting).
- No analytics/tracking, no third-party cookies.
- No financial figures, grades, phone number, home address, or client-confidential data.

## 4. Constraints

- Stack limited to semantic HTML, CSS, vanilla JS so it runs on simple static hosting with no build step (served by the owner's nginx server; also host-portable).
- All text in UTF-8; Kazakh must be human-quality.
- Must work from `file://` and over HTTPS.
- Content restricted to verified facts provided by the owner; unverified items become TODOs, not guesses.

## 5. Risks

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| Oversharing personal data | Medium | High | Content classification in `02_content_privacy.md`; private items omitted. |
| Low-quality machine Kazakh | Medium | Medium | Hand-written kk, self-review pass, owner verification TODO. |
| False or unverifiable claims | Medium | High | Only owner-supplied verified facts; election worded "ran as a candidate", finances left as TODO. |
| Broken layout on small screens | Low | Medium | Mobile-first CSS, automated 375 px no-scroll test. |
| Secrets leaking into the public repo | Low | High | Pre-push secret scan; no tokens/env in repo. |
| Copyright (fonts/images) | Low | Medium | System fonts + self-made SVG only; recorded in `LICENSES.md`. |

## 6. Backlog & iterations

Two iterations (see `requirements.csv`, column `iteration`).

- **Iteration 1 — Core:** trilingual switching + persistence, project list, responsive layout, contact. (US-01, US-02, US-03, US-04)
- **Iteration 2 — Polish:** privacy page, accessibility (labels, focus, reduced-motion), education/subjects detail, metadata translation. (US-05, US-06, US-07, US-08)

Full functional (FR), non-functional (NFR), user-story (US) and acceptance-criteria (AC) rows live in `requirements.csv`. Every US has at least one AC in Given/When/Then form, and every AC is exercised by at least one row of `tests.csv`.
