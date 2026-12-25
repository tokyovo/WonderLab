# WonderLab mobile

The Android app for WonderLab, built with Expo SDK 58, React Native, and
expo-router. The Android package is `com.tokyovo.wonderlab`. It is not
`com.bullb.wonderlab`, which another Play Store listing already uses.

## Run it

```sh
pnpm install
pnpm --filter @wonderlab/mobile start       # Expo dev server
pnpm --filter @wonderlab/mobile export      # Android JS bundle in dist/
pnpm --filter @wonderlab/mobile test        # pure logic: player, progress, profiles, storage
```

The app looks up topics it does not have, and finds the privacy policy, at
`https://wonderlab.mr-nhatvo.workers.dev` by default. To point
it at a local Worker from the Android emulator, set:

```sh
EXPO_PUBLIC_API_BASE_URL=http://10.0.2.2:8787/api pnpm --filter @wonderlab/mobile start
```

"Report a mistake" in Settings opens the phone's mail app with a letter to
`EXPO_PUBLIC_REPORT_EMAIL`. No address is set, so the button is hidden. It
stays hidden if the value is not one plain address. Anyone with the app can
read the address, so use one you are happy to make public. To turn the button
on, set it where the bundle is built. For the GitHub Actions build, that is
`env` in `.github/workflows/mobile-android-build.yml`, next to
`EXPO_PUBLIC_API_BASE_URL`. To try it on your own machine, run:

```sh
EXPO_PUBLIC_REPORT_EMAIL=facts@example.com pnpm --filter @wonderlab/mobile start
```

## Offline

Lists, search, Today's Wonder, wonders and articles all come from the catalog
bundled from `@wonderlab/shared`, so the app plays without a network. It asks
the server for two things: a topic that a link names and this version does not
have (`src/api.ts`), and Discoveries. The `@wonderlab/shared` parsers check
every answer.

`src/discovery-library.ts` keeps the Discovery list and each opened Discovery
with its picture in files. It shows the saved copy first and replaces it when
the server has a new version. The files stay under 12 MB, and the ones opened
longest ago go first. Android backs them up together with the badges, so keep
that limit well under Android's 25 MB per app.

## WonderLab Plus

`src/plus.ts` owns the purchase state and `src/plus-store.ts` connects it
to Google Play through `expo-iap`. The app keeps the last known purchase
state on the device, so an owner can read offline. It drops that state only
when Google Play answers that there is no purchase, for example after a
refund.

Purchases work only in a build installed from a Play test or production
track. In a sideloaded APK or an emulator without Play, the Plus screen
says the purchase is unavailable.

## Players and progress

Up to four players share a phone. `src/family.ts` stores them in AsyncStorage
under `wonderlab.family.v1`, and nothing is sent anywhere. The first launch
after 0.4.0 turns the old single state into the first player and leaves the
old key in place.

`src/player.ts` holds the five steps of a wonder, `src/progress.ts` holds
stars, reviews and curiosity days, and `src/paths.ts` lists the learning
paths. Settings, Plus and web links open only after the sum in
`src/grown-up.ts`.

## Review reminder

`src/reminder.ts` decides the days: at most one reminder a day at 17:00, only
when a review is due, and none after three until the app is opened again.
`modules/reminder` is a local Expo module that sets the alarm and shows the
message. It uses only Android's own classes, because `expo-notifications`
brings Firebase with it. To see what is planned on a connected phone, run
`adb shell dumpsys alarm | grep -A3 wonderlab.REMIND`.

## Assets

`assets/sounds/*.wav` come from `pnpm --filter @wonderlab/mobile sounds`, which
builds them from sine waves. `expo-audio` plays them. `app.json` blocks every
permission it would add, because the app never records or plays in the
background.

`assets/icon.png`, `assets/adaptive-icon.png`, and `assets/splash-icon.png` are
generated from the WonderLab mark. To regenerate them, run
`pnpm --filter @wonderlab/mobile assets`. The script uses the root Playwright
install.

## Google Play

Without EAS, the **Mobile Android Build (APK/AAB)** GitHub Actions workflow
builds a preview APK for phones or a signed release AAB for Play Console. See
[docs/android-builds.md](../../docs/android-builds.md).

`eas.json` defines three profiles:

| Profile | Output | Use |
| --- | --- | --- |
| `development` | APK with dev client | Local debugging. Needs `expo-dev-client` installed first. |
| `preview` | APK, internal distribution | Device testing |
| `production` | AAB, auto-incremented version code | Upload to Play Console |

Publish under the Tokyovo Play Console account. Run
`eas build -p android --profile production` to build the AAB. Then run
`eas submit -p android --profile production` to upload it to the internal
track as a draft. Both commands need an Expo account and a Play service
account key. Neither is stored in this repo.
