---
id: exchange-01
date: 2026-12-01
tool: Claude Code
model: Claude Opus 4.8
stage: planning
---

## Prompt summary

Turn the assignment brief and the owner's verified-facts sheet into a concrete requirement
set: audience, goals, scope, FR/NFR/US with Given/When/Then acceptance criteria, two
iterations, and a content/privacy classification — before writing any code.

## Exact prompt

> From the TSIS #01 brief and the verified facts about the owner, produce: (1) a requirements
> document with audience, goals, scope, constraints, risks, and a two-iteration backlog;
> (2) a machine-readable `requirements.csv` with at least 8 FR, 6 NFR, 6 US, each US having a
> Given/When/Then AC, tagged by iteration; (3) a content & privacy inventory classifying each
> item as public / private / omitted with a risk assessment. Only use verified facts; turn
> anything unconfirmed into an omission or a TODO. Keep every requirement testable so the
> browser checker and `tests.csv` can map onto acceptance criteria.

## Complete response

The plan produced:

- **Audience:** recruiters/partners, the university, trilingual readers, and screen-reader/mobile users.
- **Scope:** a trilingual static portfolio (home + privacy page) with the eight required
  `data-section` blocks, client-side language switching with persistence, original responsive design.
  Explicit exclusions: no auth, no back end for core content, no tracking, no finances/grades/phone/address.
- **Requirements:** 10 FR, 8 NFR, 8 US, each US with a Given/When/Then AC (16 requirement+AC
  rows beyond FR/NFR). Iteration 1 = core (switching, projects, responsive, contact); iteration 2 =
  polish (privacy, a11y, education detail, reduced-motion). Written to `requirements.csv`.
- **Content/privacy:** a per-section inventory in kk/ru/en; public vs private vs omitted
  classification; the "one billion" figure and hobbies deferred to owner TODO; the election
  worded "ran as a candidate"; a risk table with controls.

Full artifacts: `docs/01_requirements.md`, `docs/requirements.csv`, `docs/02_content_privacy.md`.

## Output used

All of it, with light edits. The requirement IDs became the backbone that `tests.csv`,
`03_design.md`, and the build all reference.

## Problems found

- The brief lists eight `data-section` values across "main pages". Decision: put seven on the
  home page and `privacy` on a dedicated page so both pages still carry the language buttons.
- Risk of publishing unverifiable or sensitive facts (billion-dollar figure, hobbies, election
  result). Resolved by the omission/TODO rules recorded in `02_content_privacy.md`.

## Changes made

- Split content across `index.html` (7 sections) and `privacy.html` (privacy) rather than a single page.
- Added NFR-07 (no secrets/sensitive data) and NFR-08 (reduced motion) after the risk review.

## Verification sources

- Assignment brief (TSIS #01) and the owner's verified-facts sheet.
- Owner-provided sources: bizmedia.kz (2026-11-11, mentorship), bes.media (2026-10-29, candidacy),
  digitalbusiness.kz (2025-11-17, interview). Used only to justify wording, not re-published verbatim.
