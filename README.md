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

The Flatpay design system lives in a private package registry on
GitHub. You need to tell your computer where to find it and prove
you're allowed to install it. **You only do this once.** Every future
prototype works without redoing it.

### 1. Make a personal access token (classic)

- Go to <https://github.com/settings/tokens/new>.
- Fill in:
  - **Note**: `flatpay-dk-pkg-read`
  - **Expiration**: 90 days (or longer if you like)
  - **Select scopes** → tick **`read:packages`** only. Leave everything
    else unchecked.
- Click **Generate token** at the bottom.
- Copy the token (the `ghp_...` string). Keep it somewhere safe —
  you can't view it again.
- If FLATPAY-DK uses SAML SSO, you'll see a **Configure SSO** dropdown
  next to your new token on the tokens page. Click it and **Authorize**
  the token for `FLATPAY-DK`. Without this, the token can't see the
  org's private packages.

### 2. Tell your computer about the token

Open Terminal and run:

```bash
npm login --scope=@flatpay-dk --registry=https://npm.pkg.github.com
```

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
`@flatpay-dk/portal-ui` and `@flatpay-dk/tailwind-preset` to whatever was
current when it was last updated. To grab the latest of both before
you build, run:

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
  is already wildcarded, so adding the domain to the Vercel project is
  the only extra step.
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

## Where to find help

- **Component catalog**: <https://design.flatpay.dev/components>
  — every component Claude can use, with examples.
