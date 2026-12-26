# Brief for content checkers

Goal: a parent, a teacher or a Vietnamese scientist should find nothing wrong.
You did not write this content. Assume it contains mistakes and find them.

Repo: /home/nhatvo/projects/WonderLab, branch feat/wonderlab-1.0, a checkout
shared with others. Read docs/plans/team-guide.md, and the "Open fact
questions" in docs/plans/content-map.md. For each slug read both files:
`packages/shared/src/wonders/<slug>.ts` and the article in
`packages/shared/src/topics/<slug>.ts` or `topics/more/<slug>.ts`.
Also find the topic's entry in `enrichments.ts`, if it has one. The first check
found unsafe or useless home activities there. Edit only your topics' entries.

Check, in this order:

1. **Facts.** Every number, name, date, cause and "first/only/largest" claim,
   at every level and in both languages. Open sources for anything you are not
   certain of. Check every named person and what they are credited with,
   and the year. Three older articles credited the wrong person. Check
   the lab too: does its result teach something true, and is a made-up score
   or simplified number described as such to the child?
2. **Answers.** Each question has exactly one defensible answer, and the
   marked one is it. Wrong choices are clearly wrong. The guess is answerable
   from the play, and `why` explains it.
3. **Vietnamese.** Natural, correct and warm, as a Vietnamese parent would say
   it to a child. No word-for-word translation, no wrong terms, consistent
   names, right diacritics. It must say the same facts as the English.
4. **Age and safety.** Kids text suits ages 6 to 9. Home activities are safe
   with a parent and really work.
5. **Sources.** Each cited page opens (a 403 to scripts is acceptable if a
   search confirms the page) and supports the wonder.

Fix what you find directly, with the smallest edit, in both languages. Do not
restyle text that is already right. If sources disagree, use wording that is
true either way. Do not change slugs, engines or scene names; report those.

Run `cd packages/shared && npx tsx ../../scripts/check-content.mts <slugs>`
and `npx vitest run`. Commit only your own files, one commit per few topics.

Report: errors fixed (slug, what was wrong, source), the open questions you
settled, what you could not settle, and anything the lead must decide. Say
which claims you checked against an opened source and which from knowledge.
