---
id: exchange-02
date: 2026-12-01
tool: Claude Code
model: Claude Opus 4.8
stage: implementation
---

## Prompt summary

Generate the first working version of the trilingual portfolio from the saved initial prompt
(`docs/evidence/initial_prompt.md`): semantic HTML, hand-written CSS, vanilla JS, a kk/ru/en
dictionary, the required `data-testid` / `data-section` hooks, and an original responsive design.

## Exact prompt

The exact prompt is the one frozen in `docs/evidence/initial_prompt.md` (saved to the repo before
this stage). It was followed verbatim.

## Complete response

Produced the first version of these files:

- `src/index.html` — home page with `data-section` blocks intro, education, subjects, activities,
  projects, plans, contact; sticky top bar with brand, a `data-testid="menu"` toggle, anchor nav,
  and a language switcher with `data-testid="lang-kk|ru|en"`; a hero with a self-made SVG monogram
  (`<img alt>`); project cards linking to verified public URLs.
- `src/privacy.html` — the `privacy` section, same top bar / switcher.
- `src/assets/i18n.js` — the kk/ru/en dictionary (data, separate from markup).
- `src/assets/app.js` — the i18n engine: applies the dictionary to `[data-i18n]` and
  `[data-i18n-attr]`, sets `documentElement.lang`, reflects `aria-pressed`, persists to
  `localStorage`, toggles the mobile menu, fills the year.
- `src/assets/style.css` — original mobile-first design, light/dark via `prefers-color-scheme`,
  `prefers-reduced-motion` support.
- `src/assets/monogram.svg` — self-made monogram (icon + hero image).

The verbatim first output of `index.html` is archived at
`docs/evidence/first_output_index.html.txt` for comparison against the final version.

## Output used

All of it, as the project baseline. Default in-markup language is Russian so content is readable
with JavaScript disabled; the engine then applies the saved/auto language.

## Problems found

- Project links: several candidate domains (orta.study, qadam.kz, takhet.kz, jauynger.kz) did not
  resolve from the build host, and `edulab.kz` ownership could not be verified. To avoid broken or
  false links, cards link only to URLs confirmed live and owner-attributable (systeam.kz, toqsan.kz,
  the two GitHub repos, the profile); the rest are named in prose without links.
- A stray CSS typo in the `--accent` custom property (`#3b4 fd8`) was corrected to `#3b4fd8`.

## Changes made

- Reduced the linked project cards to the five verified ones; moved Takhet+, QADAM, orta.study,
  EduLab to a non-linked "other work" line.
- Fixed the `--accent` typo.

## Verification sources

- `docs/evidence/initial_prompt.md` (frozen prompt).
- Link checks run with `curl` against each candidate URL (HTTP status recorded in `04_testing.md`).
