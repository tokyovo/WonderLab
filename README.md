# WonderLab

WonderLab is a bilingual mobile app. It explains science, strange or
fascinating phenomena, nature, space, history, and world topics in English
and Vietnamese.

The same topic is written at four depth levels:

- Kids, ages 6 to 9
- Explorer, ages 10 to 14
- Everyday Adult
- Deep Dive

Articles include illustrations. Phase 2 adds audio narration.

## Planned stack

The project uses TypeScript throughout.

| Part | Technology |
| --- | --- |
| Mobile client | React Native with Expo |
| Android store build | `.aab` for Google Play |
| Android device test build | `.apk` |
| Backend | Cloudflare Workers |
| Relational data | Cloudflare D1 |
| Object storage | Cloudflare R2 |

App architecture and package names are still being finalized. This
repository does not yet contain the Expo or Cloudflare application code.

## AI coding workflow (`pstack`)

Coding agents in this repository follow Lauren Tan's
[`pstack`](https://github.com/cursor/plugins/tree/main/pstack) skill set.
Project rules live in
[`.cursor/rules/pstack-wonderlab.mdc`](.cursor/rules/pstack-wonderlab.mdc).
Claude Code sessions read [`CLAUDE.md`](CLAUDE.md).

### Cursor

1. Install the plugin:

   ```text
   /add-plugin pstack
   ```

2. Choose models and a reasoning budget:

   ```text
   /setup-pstack
   ```

3. Start rigorous work with:

   ```text
   /poteto-mode
   ```

Pick `/poteto-mode` from the `/` menu before you type the task. To keep it
on for the whole chat, confirm with Option+Enter on macOS or Alt+Enter on
Windows.

### Claude Code

1. Add the marketplace and install the plugin:

   ```text
   /plugin marketplace add cursor/plugins
   /plugin install pstack@cursor-plugins
   ```

2. Configure models with `/pstack:setup-pstack`.
3. Start rigorous work with `/pstack:poteto-mode`.

Claude Code prefixes plugin commands, so `/poteto-mode` is
`/pstack:poteto-mode` there.

### Grok Build and cloud agents

Grok Build and Cursor cloud agents load
[`.cursor/rules/pstack-wonderlab.mdc`](.cursor/rules/pstack-wonderlab.mdc)
on every turn. That rule tells the agent to apply `pstack` and to keep
WonderLab locale, level, and stack boundaries intact.
