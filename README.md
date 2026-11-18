---
name: Portal Starter
creator: derekfidler
created: 2026-05-04
repo: https://github.com/Flatpay-Miscellaneous/lab-proto-portalStarter
preview: https://starter.prototypes.flatpay.dev
---

# Your Flatpay prototype

This is a brand-new Flatpay prototype, ready to build with Claude Code.
The Flatpay design system is wired in — fonts, colours, spacing, and
every UI component are already set up.

You don't need to know how this works. You just need to know how to use
it.

---

## First-time setup (once, ever)

The Flatpay design system (`@flatpay-dk/designsystem` and
`@flatpay-miscellaneous/proto-portal-kit`) lives in a private package
registry on GitHub. You need to tell your computer where to find it and prove
you're allowed to install it. **You only do this once.** Every future
prototype works without redoing it.

> **Not technical, or just want it done?** Open Claude Code in this folder and type **`/product-assistant:setup-github`** (from the `product-assistant` plugin) and choose "publish prototypes". It walks you through GitHub access and Vercel step by step in plain language.

### 1. Make a personal access token (classic)

- Go to <https://github.com/settings/tokens/new>.
  (This is the same token as in **Getting started** on
  <https://prototypes.flatpay.dev/getting-started>. If you already made one
  there, reuse it: it just needs `read:packages` ticked.)
- Fill in:
  - **Note**: a name you'll recognise, for example `My laptop`
  - **Expiration**: No expiration (it's a personal dev token, and you don't
    want to redo this setup every 90 days)
  - **Select scopes** → tick these five:
    - `repo`: clone, push and create repos, open pull requests
    - `delete_repo`: delete repositories
    - `workflow`: push code that includes GitHub Actions files
    - `read:org`: read org membership (the GitHub CLI needs this)
    - `read:packages`: download the private design system packages
- Click **Generate token** at the bottom.
- Copy the token (the `ghp_...` string). Keep it somewhere safe —
  you can't view it again.
- If an org uses SAML SSO, you'll see a **Configure SSO** dropdown next
  to your new token on the tokens page. Click it and **Authorize** the
  token for both `FLATPAY-DK` and `Flatpay-Miscellaneous`. Without this,
  the token can't see the orgs' private packages.

### 2. Tell your computer about the token

Open Terminal and run:

```bash
npm login --scope=@flatpay-dk --registry=https://npm.pkg.github.com
npm login --scope=@flatpay-miscellaneous --registry=https://npm.pkg.github.com
```

(Run it twice, once per scope. Use the same username and token both times.)

- **Username**: your GitHub username (e.g. `derekfidler`)
- **Password**: paste the token from step 1
- **Email**: your work email

That's it. The setting is now saved in your home folder; every
prototype you ever clone after this just works.

---

## Three things to do

### 1. Open this folder in Claude Code

In Terminal, change into this folder and start Claude Code:

```bash
cd path/to/this/folder
claude
```

(If you don't have Claude Code yet, install it from
<https://docs.anthropic.com/claude-code> first.)

### 2. Start the prototype

In another Terminal tab (or ask Claude Code to do it for you), run:

```bash
pnpm install
pnpm dev
```

You'll see a link to `http://localhost:3002`. Click it. The placeholder
page proves the design system is working.

**Optional — start on the freshest design system.** The starter pins
`@flatpay-miscellaneous/proto-portal-kit` to whatever was current when it was
last updated. To grab the latest before you build, run:

```bash
pnpm bootstrap
```

This rewrites the version ranges in `package.json` and refreshes the
lockfile. Renovate keeps the starter itself current, so you usually
don't need this — but it's there if you want bleeding-edge.

### 3. Tell Claude what to build

In the Claude Code prompt, say something like:

> "Build me a settlements dashboard. Show today's payout total at the
> top, a list of recent transactions below, and a 'Download report'
> button in the corner."

Claude will read this prototype's design rules (in `AGENTS.md`) and
use the Flatpay design system to compose what you asked for. You'll
see the page update in your browser.

---

## A few things you can edit

- **`flatpay.json`** — change the `name`, `description`, and `tags` to
  match what you're actually building. The browser tab title is derived
  from `name`, so updating it here updates the tab too. Set `previewUrl`
  to `https://<slug>.prototypes.flatpay.dev` — every prototype publishes
  to a subdomain of `prototypes.flatpay.dev`, matching its `slug`. DNS
  is already wildcarded, so pointing the alias at your deployment is the
  only extra step (see "Publishing your prototype" below).
- **README front-matter (top of this file)** — mirrors a few
  `flatpay.json` fields so `prototypes.flatpay.dev` can list this
  prototype. The `preview:` field is auto-synced from
  `flatpay.json`'s `previewUrl` on every `pnpm build` (including
  Vercel deploys) — don't edit it by hand.
- **Anything inside `app/`** — this is your prototype. Talk to Claude
  to change it.

## And a few things to leave alone

- `app/fonts/` and `app/fonts.ts` — the Flatpay brand fonts.
- `app/globals.css` — the design tokens.
- `app/layout.tsx` — the brand-font wiring (the `metadata` block reads
  from `flatpay.json`, so you don't need to touch this file to rename
  the tab).
- `app/icon.svg` — the Flatpay marque used as the browser favicon.
- `next.config.ts`, `postcss.config.mjs`, `tsconfig.json`,
  `package.json` — the build setup.

If you find yourself wanting to change one of these, Claude can almost
always solve the same problem by composing existing components
differently. Ask it for that first.

---

## Publishing your prototype

Every prototype follows the same rules. Ask Claude Code to do the steps for
you.

- **Repo**: in the `Flatpay-Miscellaneous` org, named `lab-proto-` plus the
  prototype's `slug` (for example `lab-proto-settlements`). It is **private**
  by default.
- **Access**: add `@derekfidler` with **read** access.
- **Details**: the README front-matter (top of this file) always has the
  creator, the created date and the friendly URL:
  - `creator`: your GitHub username
  - `created`: today's date as `YYYY-MM-DD`, when you create the repo. This
    starter's own front-matter has the template's date, so replace it.
  - `repo`: the repo URL
  - `preview`: `https://<slug>.prototypes.flatpay.dev` (kept in sync with
    `previewUrl` in `flatpay.json`)
- **Deploy**: deploy from your own machine straight to Vercel with the CLI.
  **Never connect the repo to Vercel's Git integration.**

```bash
# 1. Create the private repo and push
gh repo create Flatpay-Miscellaneous/lab-proto-<slug> --private --source . --push

# 2. Give @derekfidler read access
gh api -X PUT repos/Flatpay-Miscellaneous/lab-proto-<slug>/collaborators/derekfidler -f permission=pull

# 3. Create and link the Vercel project (once per prototype)
vercel link --yes --project lab-proto-<slug> --scope flatpay

# 4. Give the build the GitHub token it needs for the private packages
#    (reuses the token you logged in with and never prints it)
vercel env add GITHUB_TOKEN production --value "$(gh auth token)" --yes --scope flatpay

# 5. Deploy straight to Vercel
vercel deploy --prod --yes --scope flatpay

# 6. Point your friendly URL at the deployment printed by step 5
vercel alias set <deployment-url> <slug>.prototypes.flatpay.dev
```

DNS for `*.prototypes.flatpay.dev` is already wildcarded, so the alias is the
only extra step. Re-run steps 5 and 6 whenever you ship a new version.

The Vercel project needs the `GITHUB_TOKEN` environment variable from step 4
(a token with `read:packages`, authorized for both `FLATPAY-DK` and
`Flatpay-Miscellaneous`), because the build installs the private design system
packages. The install command in `vercel.json` uses it, so no token is stored
in the repo.

---

## Where to find help

- **Component catalog**: <https://design.flatpay.dev/components>
  — every component Claude can use, with examples.
