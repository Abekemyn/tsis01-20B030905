# 02 — Content & Privacy

All facts below are owner-supplied and verified by the owner. Nothing is invented. Where a
fact is not confirmed, it is listed as **omitted** or marked as a TODO, not published.

## 1. Content inventory (kk / ru / en)

Every published string exists in all three languages (`src/assets/i18n.js`). This table lists
the content items, not every string.

| Section (`data-section`) | Content item | kk | ru | en | Class |
| --- | --- | --- | --- | --- | --- |
| intro | Name, one-line positioning | ✓ | ✓ | ✓ | public |
| intro | Role: director of Muqan Systems | ✓ | ✓ | ✓ | public |
| education | KBTU, Information Systems, Student ID 20B030905 | ✓ | ✓ | ✓ | public |
| education | Secondary school: "Lyceum No. 39" (city omitted) | ✓ | ✓ | ✓ | public |
| subjects | Focus areas (software engineering, databases, backend, web, AI) | ✓ | ✓ | ✓ | public |
| activities | Mentoring school student Alan Baimukhan; ran as a self-nominated maslikhat candidate (Almaty, district 16, 2026-11-29) | ✓ | ✓ | ✓ | public |
| projects | Jauynger, Takhet+, TOQSAN.KZ, QADAM, orta.study, EduLab, SumrakTrading | ✓ | ✓ | ✓ | public |
| projects | GitHub repos: SumrakTrading-Laravel, natively-codex-stt-patch | ✓ | ✓ | ✓ | public |
| plans | Developing own trading algorithms and a market indicator | ✓ | ✓ | ✓ | public |
| contact | GitHub profile link, email a_yntykbaev@kbtu.kz | ✓ | ✓ | ✓ | public |
| privacy | Data handling statement | ✓ | ✓ | ✓ | public |

## 2. Classification

**Public (published):** name, birth year (2002), KBTU + specialty + student ID, lyceum name
(no city), company role, the listed public projects and GitHub links, mentorship, candidacy
(worded "ran as a candidate" — result not confirmed), focus areas, university email.

**Private (never published):** phone number, home/physical address, grades/transcripts,
identity documents, internal server addresses, client-confidential data, access tokens.

**Omitted (deliberately left out):**
- The "one billion by 19" figure — currency unconfirmed → **TODO (owner)**, not published. The
  site says only "develops his own trading algorithms and indicator".
- Lyceum city — unknown → omitted.
- Hobbies (trading, investing, AI) — marked "pending owner confirmation" in the source notes;
  shown only as professional focus, not as personal hobbies, pending confirmation → **TODO (owner)**.
- Election result — unconfirmed → only "ran as a candidate" is published.
- Projects excluded by the owner from this portfolio are not named anywhere.

## 3. Permissions

- Owner's own identity, company, education, and public projects: owner authorised publication.
- Mentorship of Alan Baimukhan and the Jauynger/Simplify collaboration: public per bizmedia.kz
  (2026-11-11). Only the public, already-reported relationship is shown; no private detail about
  the minor beyond what is publicly reported.
- Jauynger is a client project for "Kazakhstan GIS Center" JSC — only the public product name and
  the owner's role are shown; no client-confidential material.

## 4. Risk assessment

| Risk | Assessment | Control |
| --- | --- | --- |
| Oversharing | Medium → Low after classification | Private items omitted; only public facts shown. |
| Copyright | Low | System fonts and self-made inline SVG only; see `LICENSES.md`. |
| False claims | Medium → Low | Only verified facts; unconfirmed items omitted or TODO; candidacy worded carefully. |
| Bias / framing | Low | Neutral, factual tone; no superlatives that can't be verified. |
| Account / security | Low | No secrets in repo; pre-push scan; no login; no tracking. |
| Minor's privacy (mentee) | Low | Only publicly reported collaboration mentioned, nothing private. |

## 5. Contact method

A GitHub profile link and the university email `a_yntykbaev@kbtu.kz`. No web form (avoids spam,
storage, and server code); no phone or address. This keeps `has_auth=false` and stores no visitor data.

## 6. Owner TODO (content)

- Decide whether/how to state the "one billion" figure (currency).
- Confirm hobbies for publication (or keep them as professional focus only).
- Confirm the exact subject/course list if a specific list is wanted.
- Confirm the maslikhat election result before changing "ran as a candidate".
