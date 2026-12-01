# 03 — Design

## 1. Sitemap

```
/  (index.html)              — main page
   ├─ #intro                 — name + one-line positioning
   ├─ #education             — KBTU, Information Systems, student id, lyceum
   ├─ #subjects             — focus areas
   ├─ #activities           — mentorship, candidacy
   ├─ #projects             — real projects + GitHub
   ├─ #plans                — direction / what's next
   └─ #contact              — GitHub + email
/privacy.html                — privacy page (#privacy)
```

Source: `docs/diagrams/sitemap.mmd`.

## 2. Wireframes

Desktop (`docs/diagrams/wireframe-desktop.mmd`): fixed top bar (logo left, anchor nav center,
language switcher right). Below it a tall hero (intro), then full-width sections alternating a
text column and a card grid (projects as cards). Footer with contact + privacy link.

Mobile (`docs/diagrams/wireframe-mobile.mmd`, 375 px): top bar collapses — logo left, a menu
toggle (`data-testid="menu"`) and the three language buttons remain reachable. Nav links drop
into a toggled panel. Sections stack to a single column; project cards become one per row.

## 3. UML

- **Sequence** — language switch: `docs/diagrams/sequence-language-switch.mmd`.
- **Component** — static architecture: `docs/diagrams/component.mmd`.

(Both are rendered inline in `submission/01_Report.pdf`; GitHub also renders the `.mmd` content
when embedded in markdown.)

## 4. Architecture

Pure static front end — no server needed for content:

```
Browser
 ├─ index.html / privacy.html      (semantic markup, [data-i18n] + [data-section] hooks)
 ├─ assets/style.css               (mobile-first CSS, light/dark, reduced-motion)
 ├─ assets/i18n.js                 (kk/ru/en dictionary — data, separate from markup)
 └─ assets/app.js                  (i18n engine, language persistence, menu, nav)
Hosting: the owner's nginx server, static files served over HTTPS at tsis.systeam.kz.
```

On load, `app.js` reads the saved language from `localStorage` (default `ru`), applies the
dictionary to every `[data-i18n]` node, sets `document.documentElement.lang`, and translates the
`<title>` and `<meta name="description">`. No network call is needed for core content.

## 5. Navigation

- Top anchor nav with smooth in-page scrolling; a "skip to content" link for keyboard users.
- Mobile: a `data-testid="menu"` toggle opens/closes the nav panel; `aria-expanded` reflects state.
- The language switcher is present on every main page and is keyboard-focusable with accessible names.

## 6. Language switching

- `i18n.js` exports `I18N = { kk:{…}, ru:{…}, en:{…} }` keyed by stable string ids.
- Elements carry `data-i18n="key"` (text), `data-i18n-attr="alt:key,aria-label:key"` (attributes).
- `setLang(code)` updates text/attrs, `document.documentElement.lang`, `<title>`, meta description,
  the pressed-state of the language buttons (`aria-pressed`), and writes `localStorage.lang`.

## 7. Data storage

Only one value is stored: `localStorage.lang` (the chosen language, `kk`/`ru`/`en`). No cookies,
no server, no analytics, no personal data. This is the full extent of state, and it is described
to visitors on the privacy page.

## 8. Design decisions (trade-offs)

**D1 — Client-side i18n (one DOM, JS swap) over three per-language pages or server rendering.**
- Chosen: a single markup set with a JS dictionary. **Pros:** instant switching, one source of
  truth, persists via `localStorage`, runs on static hosting. **Cons:** the initial HTML carries
  only the default language for no-JS/SEO; mitigated because the default language is fully present
  in HTML and JS only enhances.
- Rejected: three separate `index` files per language — simpler per page but triples the markup,
  drifts out of sync, and turns a language switch into a full navigation.

**D2 — No framework (semantic HTML + vanilla JS) over React/Vue.**
- Chosen: vanilla. **Pros:** zero build step (required for simple static hosting), tiny payload, no
  dependency/version risk, works offline and from `file://`. **Cons:** more manual DOM code,
  which is acceptable at this size.
- Rejected: a SPA framework — a build pipeline and larger payload for no real benefit here.

**D3 — Contact via email + GitHub, no web form.**
- Chosen: `mailto:` + GitHub link. **Pros:** no back end, no stored visitor data, keeps
  `has_auth=false` and privacy clean. **Cons:** no in-page messaging — acceptable for a portfolio.

## 9. Reused components

- **Language switcher** — identical markup/behaviour on `index.html` and `privacy.html`.
- **i18n engine (`app.js`) + dictionary (`i18n.js`)** — shared by both pages.
- **Section + card pattern** — one CSS component reused across all sections.
- **Inline SVG icon set** — a small shared set (GitHub, email, menu, language), `currentColor`,
  `aria-hidden`. No icon font or external icon CDN (licensing + offline).
