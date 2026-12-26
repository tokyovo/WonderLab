# Fix round 1: shared rules

Goal: fix the reviewer's findings so WonderLab is an app children love and parents pay for. The report is
`/tmp/claude-1002/s/560212472834/scratchpad/reviews/round-1/report.md`. Read it, `CLAUDE.md` and `docs/plans/team-guide.md` first.

- Several people work in this one checkout at the same time. Edit only the files you own (below, and in your task). If you need a
  change in someone else's file, make it only if it is one or two lines, and commit it at once.
- Commit small finished steps by path: `git commit -m "..." -- <paths>`. Never `git add -A`, stash, reset, checkout or restore
  files, amend, rebase or push. End messages with `Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>`.
- `apps/mobile/src/copy.ts` is shared: add your keys (en and vi), then commit it at once.
- Every text in English and Vietnamese. In Vietnamese, call the reader "bạn"; warm and simple.
- Nothing may break: largest text at 320 px, high contrast, reduced motion, screen readers, both languages. Touch targets 48.
- Existing testIDs stay, because Maestro flows and the replay scripts use them. If one must change, list it in your report.
- Draw no emoji larger than 48 directly: use the `Emoji` components, which handle that (it crashed Android).
- Tests: behaviour, not internals. Before each commit: typecheck, eslint on your files, and the tests of the package you touched.
- The computer has 4 cores and other people on it. One browser at a time. Keep scripts to about a minute, or split them.
  Use your own folder under `/tmp/claude-1002/s/560212472834/scratchpad/r1-<name>`, your own copy of the web export and your own port.
  `playall/export-head.sh` shows how to export; don't run it as is, because it overwrites a shared folder.
- Look at what you made in screenshots before you call it done. Deploy nothing.
- Final message: commits, what you checked and how, what you did not check, anything left open.

## Who owns what
- **layout**: `apps/mobile/src/play-screen.tsx`, `src/labs/*.tsx` and `use-lab.ts` except the files below, `packages/shared/src/labs/hint*.ts`
- **sound**: `src/sound.ts`, `assets/sounds`, `scripts/generate-sounds.mjs`, new `src/labs/lab-sound*.ts`
- **hands**: `src/labs/tune.tsx`, `src/labs/scenes/`
- **missions**: finished
- **pictures**: `packages/shared/src/wonders/`, `apps/mobile/src/story-stage.tsx`, `apps/mobile/src/lab-picture.tsx`, `StoryStep` in `play-screen.tsx` (the rest of that file is layout's)
- **lead**: everything else in `apps/mobile/src`, `packages/shared/src`, `docs`
