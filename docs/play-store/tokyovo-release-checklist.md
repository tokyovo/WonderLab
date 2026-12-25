# Tokyovo release checklist: WonderLab v1.0.0 to Closed testing

This takes `com.tokyovo.wonderlab` from the repo to a Closed testing
release in the Tokyovo Play Console. Secret names, the workflow file and
the artifact name match `.github/workflows/mobile-android-build.yml` and
[`docs/android-builds.md`](../android-builds.md).

Commands assume the repo `tokyovo/WonderLab` and an authenticated `gh`
(`gh auth status`).

## 1. Create the upload keystore (once)

Skip this if you already have an upload key for this app.

```sh
keytool -genkeypair -v -storetype JKS -keystore upload.jks \
  -alias upload -keyalg RSA -keysize 2048 -validity 10000
```

- [ ] keytool prompts for the keystore password, the key password and
      the certificate name fields. Use strong passwords and store them in
      your password manager.
- [ ] Keep `upload.jks` outside the repository and back it up to at
      least two places. If you lose it, you must ask Google for an
      upload key reset.
- [ ] Record the alias (`upload` above) and the SHA-256 fingerprint:

```sh
keytool -list -v -keystore upload.jks -alias upload | grep SHA256
```

## 2. Set the four GitHub secrets

The `release-aab` build reads these repository secrets. If one is
missing, the run fails early and names it.

| Secret | Value |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | `upload.jks`, base64 encoded |
| `ANDROID_KEYSTORE_PASSWORD` | Keystore password |
| `ANDROID_KEY_ALIAS` | Key alias, for example `upload` |
| `ANDROID_KEY_PASSWORD` | Key password |

With the CLI, run these from the folder that holds `upload.jks`. Each
`gh secret set` without `--body` prompts for the value, so passwords stay
out of your shell history:

```sh
# Linux
base64 -w0 upload.jks | gh secret set ANDROID_KEYSTORE_BASE64 --repo tokyovo/WonderLab
# macOS
base64 -i upload.jks | gh secret set ANDROID_KEYSTORE_BASE64 --repo tokyovo/WonderLab

gh secret set ANDROID_KEYSTORE_PASSWORD --repo tokyovo/WonderLab
gh secret set ANDROID_KEY_ALIAS --repo tokyovo/WonderLab
gh secret set ANDROID_KEY_PASSWORD --repo tokyovo/WonderLab

gh secret list --repo tokyovo/WonderLab
```

In the browser, open the repository's **Settings > Secrets and variables
> Actions > Repository secrets > New repository secret**. Add each name and
value from the table.

- [ ] `gh secret list` shows all four names.

## 3. Build the signed AAB and download it

- [ ] Raise `expo.android.versionCode` in `apps/mobile/app.json` for
      every upload after the first. v1.0.0 ships with versionCode `3`.
      Play rejects a version code it has already seen.
- [ ] Merge the release changes to the branch you build from. These
      commands use `main`.

```sh
gh workflow run mobile-android-build.yml --repo tokyovo/WonderLab \
  --ref main -f build_type=release-aab

# Pick the run that just started, then follow it.
gh run list --repo tokyovo/WonderLab --workflow mobile-android-build.yml --limit 3
gh run watch <run-id> --repo tokyovo/WonderLab --exit-status

gh run download <run-id> --repo tokyovo/WonderLab \
  -n wonderlab-android-release-aab -D dist-android
ls dist-android   # wonderlab-v1.0.0-release.aab
```

- [ ] The run passed. It verifies with `jarsigner` that the bundle is
      signed by the upload key whose SHA-256 matches the keystore.
- [ ] `dist-android/wonderlab-v1.0.0-release.aab` exists. GitHub keeps the
      artifact for 30 days.

## 4. Play Console: Closed testing

### 4a. Create the app (once)

- [ ] **Play Console > Create app**. Name `WonderLab`, default language
      English (United States), App, Free. Accept the declarations.
- [ ] Use the package name `com.tokyovo.wonderlab`. It is fixed by the
      first upload and cannot change later.

### 4b. Store listing

Use the text and assets from [`store-listing-en-vi.md`](store-listing-en-vi.md).

- [ ] **Grow users > Store presence > Main store listing**: fill in the
      title, short description and full description for en-US.
- [ ] Add translations for **en-AU** (same text) and **vi**.
- [ ] Upload the app icon `docs/play-store/app-icon-512.png` and the
      feature graphic `docs/play-store/feature-graphic-1024x500.png`.
- [ ] Upload the eight phone screenshots from `docs/play-store/screenshots/`,
      in this order:
      1. `05-lab.png`: Rocket lab, three stars
      2. `18-popcorn.png`: Popcorn lab at the pop
      3. `20-fur.png`: Goosebumps lab, played in the picture
      4. `19-story.png`: Story card with the lab in it
      5. `07-reward.png`: Badge and stars
      6. `02-home-en.png`: Home, English
      7. `03-home-vi.png`: Home, Vietnamese
      8. `21-penguins.png`: Penguin lab, no ads and no accounts

      Each file is 1080×1920 (9:16, ratio 1.78), inside Play's limits for
      phone screenshots: each side 320–3840 px and the long side at most 2×
      the short side. The raw 1080×2400 emulator captures (2.22:1) would be
      rejected. `python3 docs/play-store/make-screenshots.py SOURCE_DIR`
      rebuilds them from the `screenshots` folder of an E2E artifact.
      `python3 docs/play-store/check-listing.py` checks their sizes along
      with the listing text.
- [ ] **Store settings**: category **Education**, contact email
      `mr.nhatvo@gmail.com`, website optional.

### 4c. App content (Policy > App content)

- [ ] **Privacy policy**: `https://wonderlab.mr-nhatvo.workers.dev/privacy`.
      Check that it is live first with
      `curl -sI https://wonderlab.mr-nhatvo.workers.dev/privacy`, which
      should return `200` and `content-type: text/html`.
- [ ] **App access**: part of the app is restricted. No login exists, but
      some topics need the `wonderlab_plus` purchase. The wording is in the
      listing doc.
- [ ] **Ads**: No ads.
- [ ] **Content rating**: complete the IARC questionnaire as described
      in the listing doc. Category Reference, News, or Educational, with
      "No" to every content question and "Yes" to digital purchases.
- [ ] **Target audience and content**: choose 6–8, 9–12 and 13–15, and
      answer the Families policy questions. The reasons are in the listing
      doc.
- [ ] **Request logs are off**, before you send the Data safety form. Deploy
      the Worker. In the Cloudflare dashboard, open the Worker that answers at
      `wonderlab.mr-nhatvo.workers.dev`. `wrangler.jsonc` calls it
      `wonderlab-api`, so check that you have the right one. Its
      Observability settings must show logs, traces and issues off, and no
      Logpush or Tail Worker. Logs stored before that stay for up to 7 days.
- [ ] **Data safety**: "No" to collecting or sharing any user data. The
      answers and what our server keeps are in the listing doc.
- [ ] Government apps, financial features, health, news: **No**.

### 4d. Closed testing release

- [ ] **Test and release > Testing > Closed testing**: use the default
      track or create one, for example `closed-v0`.
- [ ] **Countries/regions**: add at least the countries your testers
      are in, for example Vietnam and Australia.
- [ ] **Testers**: add an email list or a Google Group with **at least
      12 testers**. Copy the opt-in link and send it to them. Each tester
      must accept through the link with the Google account on their phone.
- [ ] **Create new release**: on the first upload, accept **Play App
      Signing** so that Google manages the app signing key. Upload
      `wonderlab-v1.0.0-release.aab`.
- [ ] Release name `1.0.0 (3)`. Paste the `<en-US>`, `<en-AU>` and `<vi>`
      release notes from the listing doc.
- [ ] **Review release**, fix any errors, then **Start rollout to Closed
      testing**. The first review can take several days.

### 4e. Set up WonderLab Plus

The app cannot sell anything until this section is done. Without it, the
Plus screen says the purchase is unavailable.

- [ ] **Set up a payments profile** (merchant account) for Tokyovo, with
      the bank account and tax details. Google pays out through it.
- [ ] Upload the v1.0.0 bundle first. Play only offers the product setup
      once a build with the billing permission exists.
- [ ] **Monetize with Play > Products > One-time products > Create**.
      Product ID `wonderlab_plus`, exactly. It cannot be renamed or reused.
- [ ] Name it `WonderLab Plus` in en-US, en-AU and vi. Set the price for
      each country, then **Activate** it. The app shows the price that Play
      returns, so a later price change needs no app update.
- [ ] **Settings > License testing**: add the tester Google accounts, so
      test purchases are not charged.
- [ ] On a phone that installed from the Play test link, check each case:
      buy with the approving test card, buy with the slow test card (Plus
      stays locked while the payment is pending), cancel, reinstall and
      restore, then refund the order in Console and reopen the app.
- [ ] Deploy the Worker so `/privacy` shows the Purchases section before
      the release reaches testers.

### 4f. The 12 testers for 14 days rule

Personal developer accounts created after 13 November 2023 must run a
closed test before they can apply for production. It needs **at least
12 testers who have opted in and stayed opted in for the last 14 days in
a row**.

- [ ] Check whether the Tokyovo account is a personal account that this
      rule covers. **Dashboard** shows the requirement if it applies.
- [ ] Recruit a few more than 12, because a tester who opts out resets
      the count you rely on.
- [ ] Testers keep the app installed and use it during the 14 days. Push
      at least one update (raise versionCode) if you fix their feedback.
- [ ] After 14 days, **Dashboard > Apply for production** and answer the
      questions about the test, the feedback and the release.

## After the release

- [ ] Install from the Play opt-in link on a real phone. Check that
      Browse lists 100 wonders with a Plus badge on up to 80 of them, then
      check reading in EN and VI,
      read-aloud, the Keep Exploring strip at the end of a topic, saving,
      the passport and offline reading.
- [ ] Keep `upload.jks`, its passwords and the SHA-256 fingerprint
      together in your password manager.
