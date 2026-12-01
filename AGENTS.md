# AGENTS.md — AI usage & contributor guide

AI use is **fully allowed** for this assignment ("Full AI use allowed"). This file declares how AI
was used and how anyone (human or agent) should work in this repo.

## Tools

- **Vibe platform / tool:** Claude Code
- **Model:** Claude Opus 4.8
- The AI was used as a pair-programmer; the student owns every decision and verified all output.

## How AI was used, by stage

Each stage has a real log in `ai/exchange-0N.md` with the exact prompt, the response, what was used,
problems found, changes, and verification sources.

| Stage | File | AI did |
| --- | --- | --- |
| Planning | `ai/exchange-01.md` | Drafted requirements, AC, content/privacy classification |
| Implementation | `ai/exchange-02.md` | Generated the first site version from a frozen prompt |
| Testing | `ai/exchange-03.md` | Wrote the browser test harness, produced tests.csv |
| Debugging | `ai/exchange-04.md` | Fixed the CSS typo and the unreliable links |
| Refactoring | `ai/exchange-05.md` | Anchor offset, robust animation |
| Review | `ai/exchange-06.md` | **A separate agent** reviewed; findings verified by hand |

The exact initial prompt was saved **before** the first `src/` file
(`docs/evidence/initial_prompt.md`), and the first usable output was archived
(`docs/evidence/first_output_index.html.txt`).

## Honesty rules (followed)

- All AI exchanges, tests and checkpoints are **real**, not reconstructed.
- The review was performed by an independent agent and then verified; see `docs/05_ai_review.md`.
- The "with another person" usability test is **not fabricated** — it is marked pending for the owner.
- No hidden or visible text is addressed to a grader or to an AI checker anywhere in the repo or site.

## Conventions for anyone editing this repo

- Keep the stable test hooks intact: `data-testid="lang-kk|lang-ru|lang-en"`, `data-testid="menu"`,
  and `data-section="intro|education|subjects|activities|projects|plans|contact|privacy"`.
- Translation strings live in `src/assets/i18n.js` only; keep all three languages (kk/ru/en) in
  parity (enforced by test T24).
- No external runtime dependencies, no `http://` assets, every `<img>` needs `alt`.
- After any change, run `node tools/test_site.cjs` and keep it green (22/22).
- Do not commit secrets or private data. Commit per stage with meaningful messages.
