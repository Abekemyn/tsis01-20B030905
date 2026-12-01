# Initial prompt (saved before the first version was generated)

- **Tool:** Claude Code (vibe platform)
- **Model:** Claude Opus 4.8
- **Stage:** Implementation (drives site v1)
- **Saved at:** 2026-12-01, before any `src/` file existed. See the commit that adds this file; it is earlier in history than the first `src/index.html` commit.

## Exact prompt

> Build the first working version of a personal portfolio website for a Software
> Engineering / Information Systems student. Requirements:
>
> 1. **Stack:** semantic HTML5, hand-written CSS (no framework), vanilla JS. No build
>    step. Must run as plain static files on free hosting (InfinityFree) and from
>    `file://` for local testing. No external runtime dependencies that need network
>    at load time for core content.
> 2. **Trilingual (kk / ru / en)** with client-side switching. Three language buttons
>    on every main page with `data-testid="lang-kk" | "lang-ru" | "lang-en"`. Clicking a
>    button updates `document.documentElement.lang` to `kk`, `ru` or `en`, swaps every
>    translatable string, and persists the choice in `localStorage`. All UI — buttons,
>    `<title>`, meta description, aria-labels, messages — is translated too.
> 3. **Content sections**, each marked with `data-section`:
>    `intro, education, subjects, activities, projects, plans, contact` on the home page,
>    and `privacy` on a dedicated privacy page. Both pages carry the language buttons.
> 4. **Accessibility & quality gates:** `<meta charset="utf-8">`, a viewport meta, a
>    meaningful translated `<title>`; every `<img>` has a translated `alt`; no horizontal
>    scroll at 375 px width; HTTPS-only assets (no `http://`); no broken internal links;
>    keyboard-focusable controls; `prefers-reduced-motion` respected.
> 5. **Design:** original, calm, editorial. Spirit close to mihaileric.com (quiet,
>    typographic, content-first) but not a copy. Light/dark aware. Tasteful, optional
>    animations that degrade gracefully.
> 6. **Content** comes only from verified facts supplied separately. Do not invent
>    numbers, dates, grades, phone, or address. Mark anything unconfirmed as a TODO for
>    the owner rather than guessing.
>
> Deliver `src/index.html`, `src/privacy.html`, `src/assets/style.css`,
> `src/assets/i18n.js`, `src/assets/app.js`, and any SVG assets inline or under
> `src/assets/`. Keep the markup test-friendly (the stable `data-*` hooks above).

## Why this prompt, and how it was used

This prompt was written and committed **before** the first `src/` file so the evidence
chain is honest: planning first, then one implementation pass, then test → debug →
refactor → review. The first usable output of this prompt is saved next to this file as
`first_output_index.html.txt`. Later stages changed the site; this file is a frozen
record of where it started, not the final code.
