---
name: update-starter
description: Update this repo's shared Flatpay Lab files (skills, hooks, settings, .vercelignore) to the latest version of the starter it was created from, and refresh the required plugins. Use when the user types /update-starter, or agrees after the session check says a newer starter version exists. Never touches the user's own presentation/prototype content.
---

# /update-starter — pull shared files from the latest starter

Brings the **shared** files up to date and opens a PR. It never edits the user's own
work. Do not use it inside the starter repo itself (see step 0).

## When this runs

- The user typed `/update-starter` (the conversation has a
  `<command-name>update-starter</command-name>` block): go ahead.
- You chose it because the session check reported a newer starter and the user said
  yes in this conversation: go ahead.
- Anything else: ask first with `AskUserQuestion` ("Update shared files from the
  starter?" / "Not now"), and stop on anything but yes.

## 0. Preconditions

Stop on any failure:

- `.claude/starter.json` exists. Read `starter` (e.g. `Flatpay-Miscellaneous/lab-pres-starter`),
  `version`, `managed`, `merge`.
- `gh auth status` succeeds and `git status --porcelain` is empty. If the tree is
  dirty, stop and tell the user to commit or stash first.
- The repo's own `origin` is **not** the starter (compare repo names). If it is, stop:
  the starter is the source, there is nothing to update from.

## 1. Fetch the latest starter

```bash
TMP="$(mktemp -d)"
gh repo clone "<starter>" "$TMP/starter" -- --depth 1
```

Read `$TMP/starter/.claude/starter.json`. If its `version` is not greater than the
local `version`, say "already up to date" and stop.

## 2. Apply, on a branch

`git checkout -b chore/update-starter-v<new-version>` from an up-to-date `main`
(`git pull --ff-only` first).

For every path in the **starter's** `managed` list: replace the local copy with the
starter's (delete local files under that path that the starter no longer has). These
paths are shared and not meant to be edited per project.

For every path in `merge` (today: `.claude/settings.json`):

```bash
python3 .claude/skills/update-starter/merge_settings.py <local file> "$TMP/starter/<same path>"
```

Run the merge script **from the starter's copy** (`$TMP/starter/.claude/skills/update-starter/merge_settings.py`),
since the local one may be the older version. The merge keeps the user's own settings.

Never touch anything outside `managed` and `merge`. In particular: `app/`, `components/`,
`README.md`, `flatpay.json`, `package.json`, lockfiles and anything the user wrote.

## 3. Show the change, then PR

- `git diff --stat` and a 3–5 line plain-language summary of what changed.
- Commit (`chore: update shared Flatpay Lab files to starter v<new-version>`), push,
  `gh pr create --fill`; end the PR body with the 🤖 Generated with Claude Code line.
- Do **not** merge. Tell the user to review and merge it.

## 4. Refresh plugins

For each marketplace in `starter.json` `marketplaces`:
`claude plugin marketplace update <name>`, then for each plugin in `plugins` that is
installed: `claude plugin update <name>@<marketplace>`. If any plugin from the starter's
list is missing, offer `claude plugin install <spec> --scope project`. Tell the user a
restart of Claude Code is needed for plugin changes to load.

## 5. Report

Version before → after, the PR URL, which shared files changed, and the plugins updated
or still missing. Remove `$TMP`.
