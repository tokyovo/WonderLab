# Brief for the final Vietnamese edit

Goal: a Vietnamese parent reads any page aloud and never stops to wonder at a
word. The facts are already checked. You are the last person to read this text.

Repo: /home/nhatvo/projects/WonderLab, branch feat/wonderlab-1.0, a checkout
shared with others. Read "Decisions for the final Vietnamese edit" at the end
of docs/plans/content-map.md. For each slug read every Vietnamese string in
`packages/shared/src/wonders/<slug>.ts`, in the article
(`topics/<slug>.ts` or `topics/more/<slug>.ts`) and in its entry in
`enrichments.ts`, if it has one.

1. Apply the decisions: "bạn" for the reader, one set of chemical names,
   current province names, emergency numbers.
2. Fix sentences that read as translated English: passive "được/bị" without
   need, long noun chains, "một cách", "của" piled up, English word order,
   invented terms, and words a child of that level would not know. Keep each
   level's voice. Kids sentences are short and warm.
3. Fix typing errors, wrong diacritics, and spacing or number formats
   (1.000 and 3,5 in Vietnamese).
4. Keep the meaning and every number exactly as they are. If the Vietnamese
   and English disagree on a fact, report it and do not guess.
5. Leave good text alone. Do not touch English, SVG, sources or lab numbers.
   Wonder limits: title 32, hook 90, story body 260, choice 80 characters.

Use small exact edits, reread a file just before editing it, and commit every
five or so topics, only your own files. Check with
`cd packages/shared && npx tsx ../../scripts/check-content.mts <slugs>` and
`npx vitest run`.

Report: how many topics needed changes, the kinds of problems with a few
before and after examples, anything you were unsure of, and the five passages
you would most like a native speaker to read.
