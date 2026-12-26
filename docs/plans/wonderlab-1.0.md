# WonderLab 1.0 plan

Status: proposed on 22 December 2026. No work here has started.

## Goal

Turn WonderLab from an app you read into one you play with, and learn from.

## Core loop

Every wonder takes a few minutes and follows the same five steps:

1. **Guess.** Predict what will happen.
2. **Play.** Change something in a lab and watch the result.
3. **Discover.** Swipe through short illustrated cards that explain it. The
   full article stays available underneath.
4. **Prove.** Answer a challenge and earn a discovery for the collection.
5. **Remember.** The question returns days later in a short review.

## Stages

| ID | Change | Depends on | Files owned |
| --- | --- | --- | --- |
| P1 | Playable prototype: three wonders with the full loop | none | throwaway branch |
| P2 | Lab, card and review types, with validation | P1 approved | `packages/shared/src` |
| P3 | Lab engines | P2 | `apps/mobile/src/labs` |
| P4 | Wonder player and new home screen | P2 | `apps/mobile/src/app`, `ui.tsx` |
| P5 | Collection, learning paths, review, family profiles | P2, P4 | `apps/mobile/src/progress` |
| P6 | Convert the 40 topics, then add 60 in batches of 10 | P2 | `packages/shared/src/topics` |
| P7 | Closed test, store listing, 1.0 release | P3 to P6 | `docs/play-store`, `.maestro` |

P3, P4 and P6 run in parallel. P2 lands first because all three use its types.

### P1. Playable prototype

- [ ] Ice (float and sink), rockets (thrust), Moon (tides or phases)
- [ ] Guess, Play, Discover and Prove work in English and Vietnamese
- [ ] Compare SVG with Skia on one lab. Add Skia only if SVG stutters
- [ ] APK installs on the owner's phone
- **Gate:** the owner and a few children try it. Go on only if children finish
  a wonder without help and ask for another. Otherwise change the loop first.

### P2. Types

- [ ] A lab is an engine name plus parameters, so many topics share one engine
- [ ] Lab maths is pure TypeScript with tests
- [ ] Each topic lists its sources. Validation fails without them
- [ ] Existing topics and saved progress still load

### P3. Lab engines

Candidates: forces and launch, float and sink, orbits and light, waves and
sound, particles and heat, mix and react, build a structure, grow and evolve,
zoom through scale, timeline and map.

- [ ] Each has a reset, a text alternative and a reduced-motion version
- [ ] Each runs smoothly on a low-cost Android phone. Measure frame times

### P4 and P5. Experience

- [ ] Home shows one clear next action
- [ ] Collection and paths replace the long topic list as the main route
- [ ] Review uses questions from finished wonders
- [ ] Curiosity days count up and never reset
- [ ] Profiles stay on the device, with no accounts

### P6. Content

- [ ] A writer drafts, and a separate checker tests each claim against sources
- [ ] Vietnamese is written for Vietnamese readers, not translated line by line
- [ ] The owner or another fluent reader approves a sample of every batch
- [ ] The eight thin Deep Dives are expanded

## Verification for every stage

- Unit tests, typecheck and lint
- Maestro flow on the Android emulator, with screenshots reviewed
- Measured frame times for any stage that adds motion
- Separate reviewer who did not write the code

## Not in 1.0

Ads, public leaderboards, chat, an open AI chatbot, streaks that reset, and iOS.
