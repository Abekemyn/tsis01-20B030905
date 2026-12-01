---
id: exchange-06
date: 2026-12-01
tool: Claude Code
model: Claude Opus 4.8
stage: review
---

## Prompt summary

Run an independent review with a **separate agent** (so the author is not reviewing its own work),
collect concrete findings, verify each by hand, then accept / correct / reject them with evidence.

## Exact prompt

> Independently review the static trilingual portfolio site and its docs. Do not edit — only read
> and report. Cover correctness, accessibility (WCAG), i18n completeness and key parity, HTML
> semantics, security/privacy, SEO/meta, CSS robustness, and blind spots in the test harness.
> Output a numbered list: ID, title, severity, exact file+line/selector, what's wrong, and a
> concrete fix. Don't invent problems; surface every real one, however small.

## Complete response

The reviewer returned 42 findings and withdrew 3 itself (R12, R36, R39). Highlights it flagged:
privacy wording broader than guaranteed (R32), public personal data (R33), a self-masking overflow
rule (R22), weak test assertions (R1–R3), and several a11y gaps (R10, R13, R16, R27). It confirmed
i18n key parity was exact. Full text and the per-finding decisions are in `docs/05_ai_review.md`.

## Output used

- **Accepted (9):** R16, R10, R27, R13, R25, R32, R1, R2, R3, R37/R38 — implemented as suggested.
- **Corrected (1):** R22 — kept the `overflow-x` guard but added T26 to detect true overflow,
  rather than removing the guard and risking clipped Kazakh strings.
- **Rejected (4):** R20 (deterministic default language), R18 (per-language URLs/SEO — contradicts
  the chosen architecture), R42 (harmless debug hook), R33-as-code-change (student ID is public by
  assignment design; escalated to owner as a TODO instead).

## Problems found

- The reviewer correctly identified that two tests (T03, T13) asserted weaker conditions than they
  claimed, and that FR-03/NFR-01/NFR-05 had no automated coverage. Verified by reading the harness.
- R33 is a genuine judgement call; it was escalated to the owner rather than silently changed,
  because the identifier is public by the assignment's own design.

## Changes made

- Code: `i18n.js` (nav.label, narrowed privacy), `index.html`/`privacy.html` (aria-label, aria-hidden),
  `style.css` (focus ring, fallback bg), `app.js` (Escape/resize handling).
- Tests: strengthened T03, T13; added T23–T26. Re-ran: **22/22 PASS**.

## Verification sources

- Independent reviewer agent output (summarised in `05_ai_review.md`).
- `node tools/test_site.cjs` → `docs/evidence/test_results.json` (22/22 after fixes).
- Manual re-reading of each changed file.
