# Brief for writers of new topics

Goal: turn WonderLab from an app children read into one they play with.
You write brand-new topics: a playable wonder and a four-level article each.

Repo: /home/nhatvo/projects/WonderLab, branch feat/wonderlab-1.0, a checkout
shared with others. Read these before writing:

- docs/plans/team-guide.md (rules, writing guide, orbit degrees)
- docs/plans/content-map.md (your batch, and every slug you may relate to)
- packages/shared/src/wonder.ts and the engine files in packages/shared/src/labs
- wonders/why-ice-floats.ts, wonders/pho-broth-chemistry.ts and
  wonders/tet-lunar-calendar.ts as examples of quality
- topics/why-ice-floats.ts as the article example, and types in domain.ts

For each topic write two files under packages/shared/src:

- `wonders/<slug>.ts`
- `topics/more/<slug>.ts` (imports `../../define.ts`; `widgetId: null`)

Work in this order for each topic:

1. Open at least two good sources with curl, or with web search
   (ToolSearch "select:WebSearch"). Write only what they support. Cite only
   pages you opened. Prefer agencies, universities and museums to Wikipedia.
2. Decide the surprise a child finds with their hands, then the lab, then the
   words. Use `arrange` only where order or sorting truly teaches the idea.
3. Write the wonder, then the article. English body lengths are about 60 to 90
   words for kids, 120 to 160 for explorer, 180 to 240 for adult and 260 to
   350 for deep dive. Vietnamese must also grow at every level.
4. Draw a rich SVG that shows the idea, at least as detailed as the example.
   Render it to PNG and look at it: Pillow and a browser are available, with
   PLAYWRIGHT_BROWSERS_PATH=/tmp/claude-1002/s/560212472834/scratchpad/pw and
   playwright in the repo's node_modules. Keep scratch files out of the repo.
5. Vary the place of the correct answer. Do not name living people unless a
   source you opened confirms the fact.

Check: `cd packages/shared && npx tsx ../../scripts/check-content.mts <slugs>`.
Fix everything it prints. Reread the Vietnamese as a Vietnamese child would.
Commit only your own files. Do not run content:sync.

Report briefly: slugs done, each lab's surprise, and any claim you are unsure
is true.
