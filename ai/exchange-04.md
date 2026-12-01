---
id: exchange-04
date: 2026-12-01
tool: Claude Code
model: Claude Opus 4.8
stage: debugging
---

## Prompt summary

Investigate and fix the real defects surfaced during implementation and testing — the invalid CSS
colour and the unreliable project links — and confirm the suite is green afterwards.

## Exact prompt

> Two problems were found: (1) the `--accent` CSS variable has a space in its hex value
> (`#3b4 fd8`), which is invalid; (2) several project links point to domains that do not resolve
> and one whose ownership is unverified, risking broken or false links. Find the root cause of each,
> fix at the source, and re-run the automated suite to confirm no regressions.

## Complete response

**D-1 — invalid accent colour.**
- Root cause: a typo introduced a space inside the hex literal, so the browser discarded the
  declaration and fell back to the inherited colour.
- Fix: corrected the value to `#3b4fd8` (single declaration). Verified the accent now renders on
  buttons, links and the active language button (see `docs/evidence/desktop-home.png`).

**D-2 — unreliable project links.**
- Root cause: the draft linked every named project, but only some have a resolvable, owner-owned
  public URL. `orta.study`, `qadam.kz`, `takhet.kz`, `jauynger.kz` did not respond from the build
  host; `edulab.kz` responds but could not be confirmed as the owner's.
- Fix: the projects grid now links only verified, owner-attributable URLs (systeam.kz, toqsan.kz,
  two GitHub repos, the profile). The remaining projects are named in a non-linked "other work"
  line, so nothing on the page is a broken or false link. Confirmed by T18 (no broken internal
  links) and the T20 `curl` table.

## Output used

Both fixes kept. No other behaviour changed.

## Problems found

None beyond D-1 and D-2. The automated suite stayed green (18/18) after the fixes; no failing test
remained to chase.

## Changes made

- `src/assets/style.css`: `--accent` corrected.
- `src/index.html`: project grid reduced to verified links; "other work" line added.

## Verification sources

- `node tools/test_site.cjs` → `docs/evidence/test_results.json` (18/18 PASS).
- `curl` status codes for each external URL (`04_testing.md`, T20).
