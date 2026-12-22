# WonderLab

WonderLab is a bilingual curiosity app. It explains science, space, nature,
strange phenomena, history, and the human body in English and Vietnamese.
Each topic is written at four depths: Kids (6 to 9), Explorer (10 to 14),
Everyday Adult, and Deep Dive.

This repository contains the MVP web client and the Cloudflare Workers + D1
API. Audio narration stays out of scope. The content model can accept
narration later without a breaking change.

## Packages

| Path | Role |
| --- | --- |
| `packages/shared` | Domain types, validators, catalog, and query helpers |
| `apps/api` | Workers API and D1 schema |
| `apps/web` | React + Vite web app |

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
pnpm dev
```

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
