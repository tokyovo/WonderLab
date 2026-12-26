# From a crash to a draft fix

The workflow [`crash-fixes.yml`](../.github/workflows/crash-fixes.yml) reads new
crashes from Sentry every four hours. It opens one GitHub issue for each, lets
Claude look for the cause, and offers a tested fix as a draft pull request. You
decide what is merged. The workflow never merges, never publishes an app update
and never changes anything in Sentry.

## What each job may do

| Job | What it does | Rights |
| --- | --- | --- |
| Read Sentry | Reads unresolved issues and passes on checked facts | The Sentry token; read the code |
| Make the issues | One issue for each crash, and picks at most one to fix | Write issues |
| Claude looks for the cause | Writes a failing test, then the fix | The Claude token; read the code |
| The new test fails without the fix | Runs the new test without and with the fix | Read the code |
| With the fix | Types, lint and all tests, side by side | Read the code |
| On the emulator | The Maestro flows, when the app or the shared code changed | Read the code |
| Open a draft | Pushes the branch and opens the draft, or says on the issue why there is none | Write code, issues and pull requests; starts nothing from the patch |

The limits are in [`limits.mts`](../scripts/crash-fixes/limits.mts): two fixes a
day, one try for each crash, ten new issues a day. To allow one more try, take
the label `crash-fix-tried` off the issue.

## Why the issue does not show the error message

The address that takes our crashes is inside the app, so anybody can send us an
invented crash with any text in it. This repository is public as well. So
[`report.mts`](../scripts/crash-fixes/report.mts) passes on no free text, neither
to the issue nor to Claude. The error type must be on a list. A file, a line and
a function must exist in our code at the commit of the release, and that commit
must be on `main`. The link in the issue leads to the full report in Sentry.

A crash from a build whose commit is not on `main` yet is skipped. It is picked
up by the first run after the merge.

Claude has no shell and no network. It can read the checkout, edit the source of
the app, the API and the shared code, and start tests in a sandbox. Topics,
wonders, `config.ts`, the crash reports and the privacy page are closed to it.

## Switch it on

1. **Make a Sentry token that can only read issues.** In Sentry: Settings >
   Custom Integrations > Create New Integration > Internal Integration. Name it
   `GitHub crash issues`. Under *Permissions* set *Issue & Event* to *Read* (the
   scope `event:read`) and leave all others at *No Access*. Leave the webhook URL
   empty. Save, then copy the token from the bottom of the page.
2. **Give it to GitHub.** In the repository: Settings > Secrets and variables >
   Actions > New repository secret, with the name `SENTRY_READ_TOKEN`.
3. **Check the Claude token.** `CLAUDE_CODE_OAUTH_TOKEN` must be in the same
   list. `claude.yml` uses it already.
4. **Let Actions open pull requests.** Settings > Actions > General > Workflow
   permissions: tick *Allow GitHub Actions to create and approve pull requests*.
   Leave *Read repository contents and packages permissions* selected.
5. **Merge the workflow to `main`.** GitHub runs a schedule only from there.
6. **Turn the switch.** Settings > Secrets and variables > Actions > Variables >
   New repository variable: `CRASH_FIXES` with the value `on`.
7. **Try it.** Actions > Crash fixes > Run workflow. The log of *Read Sentry*
   shows what was passed on and what was skipped, and why.

To switch it off, delete the variable or give it any other value. A run that has
started goes on; cancel it under Actions.

## When a draft arrives

GitHub holds back the usual checks on a pull request that a workflow opened. The
same checks have already run in the workflow. To run them again, press *Approve
and run* in the pull request. This also starts the Claude review.

Read whether the fault can really happen on a phone. The tests here run plain
TypeScript and cannot draw a screen, so Claude often cannot reproduce a crash
that is only in a screen, and then it changes nothing. It does not try crashes in
native code at all, nor a crash of a build whose source map Sentry does not have,
such as the APKs that GitHub builds. After the merge, publish the app update and resolve the issue
in Sentry yourself.

GitHub stops the schedule of a public repository after 60 days without activity,
and shows a button to start it again.
