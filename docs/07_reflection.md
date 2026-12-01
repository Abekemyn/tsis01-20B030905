# 07 — Reflection

This assignment allowed full use of AI, so I treated the AI as a pair-programmer and myself as the
engineer who owns every decision. The most useful discipline turned out to be ordering the work the
way a real project runs — requirements, then design, then one implementation pass, then
test → debug → refactor → review — and committing at each checkpoint. Freezing the initial prompt
before any `src/` file existed forced me to think about what the site had to do before thinking
about how it would look, and it kept the evidence honest: the commit history shows planning earlier
than code, not reconstructed afterwards.

The part I underestimated was content, not code. Building a trilingual site is only half technical;
the other half is deciding what is true and what is mine to publish. Several "facts" I could have
put on the page were either unverified (a revenue figure, hobbies) or sensitive, so the real work
was classification — public, private, or omitted — and writing that down in `02_content_privacy.md`
before writing copy. I also learned to distrust convenient links: four project domains did not
resolve and one could not be confirmed as the owner's, so I linked only verified, owner-attributable
URLs and named the rest in prose. That single decision removed a whole class of "broken or false
link" failures.

Technically, two design choices shaped everything. First, client-side i18n with one DOM and a
separate dictionary (`i18n.js`) instead of three pages per language — this made switching instant
and kept the content in one place, at the cost of only the default language being present for
no-JavaScript crawlers. Second, no framework and no build step, because the site has to run as flat
files on plain static hosting; the trade-off is more manual DOM code, which at this size is fine. Keeping
the translation strings out of the markup also made a test possible: a parity check that all three
languages expose exactly the same 69 keys, which would have caught a missing translation that the
eye never would.

Testing changed how confident I am in the result. The automated harness drives real Chrome and
checks the things a human forgets under deadline — 375 px overflow, `http://` assets, broken
anchors, persistence across reload. It passed early, which was a warning in itself: a green suite
can hide weak assertions. The independent review (run by a separate agent, then verified by hand)
proved that — it showed that my reduced-motion test would have passed even if the feature were
deleted, and that I had no test for the invalid-language fallback. I accepted those, corrected one
finding differently than suggested (I kept the `overflow-x` guard but added a test that measures
true element overflow so the guard can't hide a bug), and rejected a few with reasons, including an
SEO change that contradicted the architecture I had deliberately chosen. Disagreeing with a
reasonable suggestion, and writing down why, felt more like engineering than accepting everything.

If I did it again, I would write the privacy copy last, after the hosting is decided, because the
honest wording ("the site's code stores nothing, but any host keeps server logs") depends on where
it runs. I would also add a small accessibility audit (axe-core) to the harness from the start. The
biggest lesson is that AI makes the typing fast, so the scarce resource becomes judgement —
deciding what is true, what to publish, and which suggestions to refuse.
