# WonderLab

Instructions for Claude Code sessions in this repository.

WonderLab is a bilingual mobile app. It explains science, strange or
fascinating phenomena, nature, space, history, and world topics in English
and Vietnamese. The same topic is written at four depth levels: Kids
(ages 6 to 9), Explorer (ages 10 to 14), Everyday Adult, and Deep Dive.
Content includes illustrations. Phase 2 adds audio narration.

The planned stack is TypeScript throughout:

- React Native with Expo for the mobile client
- Android `.aab` for Google Play and `.apk` for direct device testing
- Cloudflare Workers, D1, and R2 for the backend

App architecture and package names are still being finalized. Do not
scaffold a full Expo or Cloudflare project unless the user asks for that
work.

Cursor and cloud agents also load
[`.cursor/rules/pstack-wonderlab.mdc`](.cursor/rules/pstack-wonderlab.mdc).
Claude Code does not read `.mdc` files, so this file carries the same
project rules.

## pstack

Follow Lauren Tan's
[`pstack`](https://github.com/cursor/plugins/tree/main/pstack) skill set
on every non-trivial task.

Install the plugin once per machine:

```text
/plugin marketplace add cursor/plugins
/plugin install pstack@cursor-plugins
```

Then configure models:

```text
/pstack:setup-pstack
```

Claude Code prefixes plugin commands. Start rigorous work with
`/pstack:poteto-mode`. Cursor uses `/poteto-mode` for the same skill.

Read the Claude Code adapter in the installed plugin at
`docs/harness/claude-code.md` once per session. Map Cursor tool names
with that file. When a skill step needs a Cursor-only feature, skip that
step with one line and continue.

If `pstack` is not installed, still follow the skills and principles in
this file. Tell the user the install commands above.

## Skills

| Skill | Use it when |
| --- | --- |
| `/pstack:poteto-mode` | Default entry point for any non-trivial task |
| `/pstack:architect` | The change crosses a function, module, or service boundary |
| `/pstack:tdd` | You are fixing a bug and a cheap local test can capture the broken behavior |
| `/pstack:typescript-best-practices` | You read or edit TypeScript |
| `/pstack:interrogate` | A diff or design needs adversarial review |
| `/pstack:blast-radius` | A small change may break callers, locales, levels, or the other runtime |
| `/pstack:create-verification-skill` | The repo has a runnable app and no scripted way to drive it |
| `/pstack:unslop` | You write or edit prose |
| `/pstack:technical-writing` | You write or edit docs, commit messages, or PR descriptions |

## Core principles

- **Foundational thinking.** Get the data shape right before you write logic.
- **Type system discipline.** Make illegal states unrepresentable. Parse
  external data at the boundary. Exhaust unions.
- **Boundary discipline.** Validate at CLI, config, network, and storage
  edges. Keep domain logic in pure TypeScript.
- **Prove it works.** Check the real artifact. Compilation is not proof.
- **Minimize reader load.** Cut pass-through layers and hidden mutable state.
- **Model the domain.** Encode locale, depth level, and content identity in
  types and tables.

## Domain boundaries

- Every user-facing string and content record has an English (`en`) form
  and a Vietnamese (`vi`) form.
- Depth level is a closed set: Kids, Explorer, Everyday Adult, Deep Dive.
- A content item is identified by topic, locale, and level. Do not reuse
  Kids copy for Deep Dive, or English copy as a stand-in for Vietnamese.
- The Expo app owns UI, navigation, locale selection, and level selection.
- Workers own HTTP APIs, auth checks, and orchestration.
- D1 owns structured records.
- R2 owns binary assets such as illustrations and, later, audio.
- Shared domain types live in TypeScript that both the app and the Workers
  can import.
- Keep Phase 2 audio narration as a later boundary unless the task is
  about narration.

## Engineering discipline

- Name the data shape first. Then write the code that uses it.
- Change the smallest surface that meets the request.
- Do not add a dependency, service, or abstraction until a current task
  needs it.
- Verify against the real artifact for the change.
- When a task is done, report what you checked and what you could not check.
