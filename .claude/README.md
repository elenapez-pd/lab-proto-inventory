# Shared Flatpay Lab setup (`.claude/`)

Everyone who works from this starter gets the same plugins, hooks and skills.

| Piece | What it does |
|---|---|
| `settings.json` | Registers the `lab-plugins` marketplace (auto-updating) and turns on the team's plugins. Claude Code asks you to trust the folder the first time. |
| `starter.json` | Which starter this repo came from, its version, the required plugins, and which files are shared. |
| `hooks/session-check.py` | Runs when a session starts. Tells you about missing plugins, a clone that is behind `origin`, a newer starter version, and (weekly) MCP sign-ins. It only tells you; Claude asks before running anything. |
| `skills/update-starter` | `/update-starter` — pulls the latest shared files from the starter and opens a PR. |

**Publishing and GitHub access:** `/product-assistant:ship` (README header, preview image, PR, merge, Vercel deploy,
cleanup) and `/product-assistant:setup-github` (plain-language GitHub token and Vercel setup) come from the
`product-assistant` plugin, which `settings.json` turns on. They are not files in this folder.

## For people using the starter

- First time in a repo: accept the trust prompt, then install the plugins when the
  session check lists them. Sign in to MCP servers with `/mcp`.
- Plugins from `lab-plugins` update in the background at startup. Private marketplaces
  need working git access to `Flatpay-Miscellaneous` (the same `gh` login you use
  for the repos).
- Keep the starter's shared files current with `/update-starter`.

## For people maintaining the starter

When you change anything under the paths listed in `starter.json` -> `managed` (or the
plugin list), **bump `version` in `starter.json`** in the same PR. That is what makes
every downstream repo get the "newer starter" prompt. Without a bump nobody is told.
