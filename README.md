# WonderLab

WonderLab is a bilingual science app for children aged 6 to 14 and the
adults who play with them. It covers science, space, nature, strange
phenomena, history, and the human body in English and Vietnamese.

Each of the 100 wonders has two parts:

- **A lab to play.** Guess, play three missions, discover why, prove it, and
  come back later to remember it. Ten small simulation engines run all the
  labs.
- **An article to read** at four depths: Kids (6 to 9), Explorer (10 to 14),
  Everyday Adult, and Deep Dive.

The Android app is the main product. The website shows the articles only.

## Packages

| Path | Role |
| --- | --- |
| `packages/shared` | Domain types, the 100 articles and labs, engines, validators, and query helpers |
| `apps/mobile` | The Android app. See [its README](apps/mobile/README.md) |
| `apps/api` | Workers API and D1 schema |
| `apps/web` | React + Vite website |

## Add a wonder

1. Write the article in `packages/shared/src/topics/more/<slug>.ts` and the
   lab in `packages/shared/src/wonders/<slug>.ts`, in both languages.
2. Stage both files, then run `node scripts/sync-content.mjs`. It rebuilds
   the indexes from the files git tracks.
3. From `packages/shared`, run `npx tsx ../../scripts/check-content.mts <slug>`.
   It proves that every mission can be won and that both languages are there.

## Install

```bash
pnpm install
pnpm exec playwright install chromium
```

## Run locally

Apply the D1 schema and seed the 100 topics, then start both apps:

```bash
pnpm db:migrate
pnpm db:seed
pnpm db:seed:discoveries
pnpm dev
```

`db:seed:discoveries` reads `content/discoveries`. It puts the texts in the
local D1, and the pictures and the finished list in the local R2. It also makes a small cover from
each photo for its card in the list, which needs `ffmpeg` on your computer.

The API listens on `http://127.0.0.1:8787`. The web app listens on
`http://127.0.0.1:5173` and proxies `/api` to the Worker.

If the API is down, the web app falls back to the built-in catalog.

## Tests and builds

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## Verification

`pnpm verify` runs typecheck, lint, tests, and builds, then starts the real
API and web app, drives the UI, and writes screenshots to `artifacts/verify/`
and `/opt/cursor/artifacts/`.

```bash
pnpm verify
```

## Free topics and WonderLab Plus

The Android app is free to install. `packages/shared/src/access.ts` lists
the 20 free topics. Today's Wonder is also open for the day. Every other
topic needs WonderLab Plus, a one-time Google Play purchase with the
product ID `wonderlab_plus`.

The gate is in the Android app only. The API and the web app still serve
every topic to anyone.

## API

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/api/health` | `{ ok, topics }` |
| GET | `/api/categories` | Bilingual category labels |
| GET | `/api/daily` | `locale`, `level` |
| GET | `/api/topics` | `locale`, `level`, `category`, `q` |
| GET | `/api/topics/:slug` | Full topic, or one `locale` / `level` |

Invalid `locale`, `level`, `category`, or slug values return 400. Unknown
slugs return 404.

## Agent workflow

Coding agents follow
[`.cursor/rules/pstack-wonderlab.mdc`](.cursor/rules/pstack-wonderlab.mdc).
Install [`pstack`](https://github.com/cursor/plugins/tree/main/pstack) with
`/add-plugin pstack` in Cursor.

A crash of the app can become a GitHub issue and a draft fix by itself. See
[docs/crash-fixes.md](docs/crash-fixes.md).
