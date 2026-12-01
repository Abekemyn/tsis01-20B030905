---
id: exchange-05
date: 2026-12-01
tool: Claude Code
model: Claude Opus 4.8
stage: refactoring
---

## Prompt summary

Improve maintainability and fix a real UX flaw (anchored sections hidden under the sticky top bar)
without changing behaviour or breaking any test.

## Exact prompt

> Review the CSS/JS for small quality issues. In particular: when a nav anchor is clicked the sticky
> header overlaps the top of the target section. Fix it cleanly, remove any brittle selectors, and
> keep all 18 automated tests green.

## Complete response

- **Anchor offset:** added `scroll-margin-top: 72px` to `.section` so in-page navigation lands below
  the sticky top bar instead of under it. This is the standards-friendly fix (no JS scroll math).
- **Animation selector:** replaced the fragile `.section:nth-child(2) .reveal` rule with a simple
  `.reveal:nth-child(n)` stagger, which is robust to section reordering and still disabled under
  `prefers-reduced-motion`.

## Output used

Both changes kept. No markup hooks changed, so the test contract is intact.

## Problems found

- The sticky-header overlap was a genuine usability defect caught by manual review, not by the
  automated suite (the suite checks structure, not scroll position). Recorded here so the fix is
  traceable.

## Changes made

- `src/assets/style.css`: `scroll-margin-top` on `.section`; simplified reveal stagger.

## Verification sources

- `node tools/test_site.cjs` → 18/18 PASS after the change (`docs/evidence/test_results.json`).
- Manual check: clicking each nav link now shows the section heading, not a heading clipped by the bar.
