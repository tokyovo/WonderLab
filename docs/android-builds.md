# Android builds

The **Mobile Android Build (APK/AAB)** workflow
(`.github/workflows/mobile-android-build.yml`) builds the WonderLab Android
app from `apps/mobile`. It runs `expo prebuild` on the runner and builds with
Gradle, so it needs no EAS account.

| Build type | Output | Signed with | Use |
| --- | --- | --- | --- |
| `preview-apk` (default) | `wonderlab-v<version>-preview.apk` | Expo template debug key | Install directly on a phone for testing |
| `release-aab` | `wonderlab-v<version>-release.aab` | Your Play upload key | Upload to Google Play Console |

`<version>` comes from `expo.version` in `apps/mobile/app.json`. Both builds
embed the JS bundle and call the live API at
`https://wonderlab.tokyovo.workers.dev/api`.

## Build and install a preview APK

1. In GitHub, open **Actions > Mobile Android Build (APK/AAB) > Run workflow**.
2. Pick the branch, leave **build_type** as `preview-apk`, and run it.
   Pushing a tag that starts with `v` (for example `v0.2.0`) also builds a
   preview APK.
3. When the run finishes, download the `wonderlab-android-preview-apk`
   artifact from the run's summary page. GitHub keeps it for 30 days.
4. Unzip it. On the phone, allow installs from unknown sources for your file
   manager or browser, then open the `.apk`. Or install over USB with
   `adb install -r wonderlab-v0.2.0-preview.apk`.

The APK contains `arm64-v8a` and `armeabi-v7a` native libraries, which covers
real Android phones. It does not run on x86_64 emulators. The
`mobile-e2e.yml` workflow builds its own x86_64 APK for that.

The preview APK is signed with a debug key, so Google Play rejects it, and a
phone with a Play Store build of the app must uninstall that build first.

## Updates after the APK

A phone with the app gets new JavaScript and pictures by itself. See
"Updates without a new APK" in [the app's README](../apps/mobile/README.md).
A new APK or AAB is needed only when the native parts change, and then
`runtimeVersion` in `app.json` changes too. An APK keeps the server address it
was built with.

## Crash reports of a build

An APK from this workflow counts as a test APK, so its crash reports start on. See
"Crash reports" in [the app's README](../apps/mobile/README.md). The workflow does
not send its source maps to Sentry, so reports of its builds show addresses in the
bundle in place of our code.

## Build a release AAB for Google Play

Run the workflow with **build_type** `release-aab`. It needs four repository
secrets, set under **Settings > Secrets and variables > Actions**:

| Secret | Value |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | The upload keystore file, base64 encoded: `base64 -w0 upload.jks` (macOS: `base64 -i upload.jks`) |
| `ANDROID_KEYSTORE_PASSWORD` | The keystore password |
| `ANDROID_KEY_ALIAS` | The upload key's alias |
| `ANDROID_KEY_PASSWORD` | The upload key's password |

If any secret is missing, the run fails in its first steps, before
installing anything, and the error names the missing secrets.

To create an upload keystore if you do not have one:

```sh
keytool -genkeypair -v -storetype JKS -keystore upload.jks \
  -alias upload -keyalg RSA -keysize 2048 -validity 10000
```

Keep `upload.jks` and its passwords outside the repository. With Play App
Signing, Google holds the app signing key, and this upload key only proves an
upload came from you.

How the workflow signs the bundle:

- It decodes the keystore into the runner's temp directory and checks that
  the alias and password open it.
- It writes the Android Gradle plugin's `android.injected.signing.*`
  properties into the `android/gradle.properties` that prebuild generated on
  the runner. These override the template's debug signing for the release
  build. Nothing is written to the repository or the Gradle cache, and the
  passwords never appear on a command line.
- After `bundleRelease`, it runs `jarsigner -verify` and checks that the
  bundle's signing certificate has the same SHA-256 fingerprint as the upload
  key. A bundle signed with any other key fails the run.
- It deletes the keystore at the end of the job.

Download the `wonderlab-android-release-aab` artifact and upload the `.aab` in
Play Console. Raise `expo.android.versionCode` in `apps/mobile/app.json`
before each Play upload, because Play rejects a version code it has already
seen.
