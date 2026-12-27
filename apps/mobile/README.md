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
`https://wonderlab.tokyovo.workers.dev` by default. To point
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

## Updates without a new APK

At each start the app opens at once with what is on the phone, and
`expo-updates` asks our own server in the background whether there is newer
JavaScript or pictures. A downloaded update runs from the next start on. The
app never restarts by itself: Settings shows a button when an update waits.
The app takes only updates signed with our key. Its certificate is
`certs/certificate.pem`.

```sh
pnpm app-update COMMIT --dry-run    # builds and signs it, uploads nothing
pnpm app-update COMMIT --remote     # puts it live
pnpm app-update --back --remote     # phones go back to the update before
pnpm app-update:ask https://wonderlab.tokyovo.workers.dev/api   # asks as a phone does
```

`runtimeVersion` in `app.json` is a hash of the native parts, made by
`scripts/native-version.mjs`. A phone gets only updates with the same hash as
its APK. `pnpm test` fails when a change to a native module, a permission or a
config plugin makes the hash stale. Then run
`pnpm --filter @wonderlab/mobile native-version --write`, and build a new APK
before you publish: older APKs get no update of the new version.

The private key is on the publishing machine only, in
`~/.wonderlab-keys/private-key.pem`. Keep a copy somewhere safe. Without it, no
APK that is out there can ever be updated this way again.

`plugins/backup-without-updates.js` keeps downloaded updates out of Android's
backup, where they would push out the badges.

`requestHeaders` in `app.json` blanks what `expo-updates` would tell the server
about a phone: a random number of its own, the last crash and the updates that
failed. The privacy page says so, and a test compares the two.

## What's new

After a big change, Home shows one card that says what is new, until somebody
closes it. The words are in `NEWS` in `src/news.ts`, newest first, in both
languages. Add an entry at the top when a family should hear of a change, and
none for a small fix. People who install the app for the first time do not see it.

## Crash reports

When the app crashes or something in it breaks, it can send a short report to our
project at Sentry, in the EU. A switch in Settings turns this on or off. Until a
grown-up touches it, reports are on in our test APKs and off in the version from
Google Play (`CRASH_REPORTS_DEFAULT` in `src/crash-report.ts`). The app tells the
two apart by the key that signed it. Google Play signs with a key of its own, and a
key that the app does not know counts as Google Play.

A report is made new from a short list of fields: what broke, where in the code, and
which version of the app and of Android. Two places have that list, because crashes
in Kotlin, Java and C++ never pass through JavaScript: `src/crash-report.ts` and
`modules/crash-reports`. A new field has to be added there by hand. Change the
privacy page too when you add one.

Dev servers, builds that ask a server on this computer, and the end-to-end tests
(`EXPO_PUBLIC_E2E`) send nothing.

After such an error the player sees a page with a "Start again" button
(`src/crash-page.tsx`), and the report leaves at once. Without that page the phone
would show an empty white one. An error before the app is on the screen still goes to
the phone, because `expo-updates` then takes a broken update back
(`src/crash-guard.ts`).

`metro.config.js` gives each bundle and its source map the same number, so Sentry can
show our own code in a report. `pnpm app-update` sends the map to Sentry, for which
the `sentry` command line tool must be logged in. Maps are never in an APK or an
update.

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
