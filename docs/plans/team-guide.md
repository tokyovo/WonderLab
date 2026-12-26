# Team guide for WonderLab 1.0

Read `CLAUDE.md`, `docs/plans/wonderlab-1.0.md` and this file first.
The branch is `feat/wonderlab-1.0`. Everyone shares one checkout.

## Rules

- Edit only the files you own. Ask the lead (`team-lead`) for any other change.
- Never switch branch, stash, reset or push. Commit only your own paths:
  `git commit <paths> -m "..."`. If git is locked, wait and retry.
- No deploys, no Play Console, no messages to anyone outside the team.
- All user-facing text exists in English and Vietnamese.
- pnpm is not on PATH. Use `npx -y pnpm@10.33.4 --filter @wonderlab/shared test`.
- Run slow checks at the same time when they are independent. The machine has
  4 cores, so run no Gradle builds. The lead runs Android builds on GitHub.
- Report what you checked and what you did not.

## Audience

Children aged 6 to 14, playing with a parent. Adult levels stay as a bonus.
It should feel like a toy that happens to teach, not a worksheet.

## The prototype

`git show prototype/playable-wonders:apps/mobile/src/play/labs.tsx` and
`player.tsx` show the loop and feel to start from. That code is throwaway.
Improve on it. Do not copy it as is.

## Contracts

- `packages/shared/src/labs/*.ts`: ten pure engines. Screens call `start`,
  `read` and `met`. Never repeat their maths in a component.
- `packages/shared/src/wonder.ts`: the `Wonder` type and its text limits.
- `packages/shared/src/review.ts`: the Remember schedule.
- A lab component receives `{ lab, locale, accent, onMission }` and calls
  `onMission(0 | 1 | 2)` once the reader has settled on a winning state.

## Writing a wonder

One file per topic: `packages/shared/src/wonders/<slug>.ts`. Copy the shape of
`why-ice-floats.ts`. For a new topic also write
`packages/shared/src/topics/more/<slug>.ts`, in the shape of
`topics/why-ice-floats.ts`. Export names are the slug in camelCase.
Do not run `content:sync`; the lead does.

- Written for a bright 8-year-old: short words, short sentences, active voice.
- The guess is a real question with a tempting wrong answer, and playing the
  lab reveals the truth.
- Missions go easy, medium, clever. The clever one needs the idea, not luck.
- Lab numbers are real or close to it. Say so in the text when simplified.
- Never let the correct answer be the longest choice every time. Vary its place.
- Vietnamese is written for Vietnamese children, not translated word by word.
  Use the terms in Vietnamese school textbooks.
- `sources`: at least two pages you opened and that support the claims. Prefer
  science agencies, universities, museums and encyclopedias.
- "together" uses things found at home and is safe. Name an adult for heat,
  blades or water.
- Sensitive history is told with care, without gore or politics.
- Article levels must differ in depth, not only in length. The deep dive is
  the longest and most exact, in both languages.
- Each new article needs its own drawn SVG. Relate it only to slugs in the map.

Check your own files before you report: `cd packages/shared && npx tsx
../../scripts/check-content.mts <slug> ...` prints every problem.

## What degrees mean in each orbit view

Arc names appear in the status line, so they must match the drawing.
Angles grow anticlockwise.

- `phase`, `tide`, `eclipse`: the Moon goes around Earth. 0 is the Sun's side
  (new Moon, solar eclipse). 180 is the far side (full Moon, lunar eclipse).
  Tides are biggest at 0 and 180 and smallest at 90 and 270.
  Eclipses do not happen every month, because the Moon's path is tilted. Say so.
- `season`: Earth goes around the Sun. 0 is June (north pole leans to the Sun),
  90 September, 180 December, 270 March.
- `tilt`: Saturn goes around the Sun, seen from Earth. Rings are wide open at
  0 and 180, and edge-on at 90 and 270.

## Scenes for the tune lab

`scene` in a tune config names one drawing. The list is TUNE_SCENES in
`packages/shared/src/labs/tune.ts`. Always pick the specific scene that shows
your topic, such as `meteor`, `heart` or `terraces`. The last seven are plain
fallbacks. A scene is drawn for one topic's sliders, so two topics never share
one: `brain` is coffee, `memory` and `sleep` are their own, `storm` is Jupiter
and `typhoon` is typhoons. If nothing fits, ask the lead for a new scene.

## Protect each other's unsaved work

Several agents share this checkout. Never run `git checkout`, `git restore`,
`git reset`, `git stash` or `git clean` on a path you do not own, and never on
the whole tree. To test old or clean code, clone the repo into your scratch
folder. Commit your own work often.
