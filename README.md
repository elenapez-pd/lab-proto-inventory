# Your Flatpay prototype

This is a brand-new Flatpay prototype, ready to build with the AI editor
you already installed (Cursor, Claude Code, or Codex). The Flatpay
design system is wired in — fonts, colours, spacing, and every UI
component are already set up.

You don't need to know how this works. You just need to know how to use
it.

---

## First-time setup (once, ever)

The Flatpay design system lives in a private package registry on
GitHub. You need to tell your computer where to find it and prove
you're allowed to install it. **You only do this once.** Every future
prototype works without redoing it.

### 1. Make a personal access token

- Go to <https://github.com/settings/personal-access-tokens/new>.
- Fill in:
  - **Token name**: `flatpay-dk-pkg-read`
  - **Resource owner**: `FLATPAY-DK`
  - **Expiration**: 366 days
  - **Repository access**: "All repositories"
  - **Permissions → Repositories → Packages**: Read-only
- Click **Generate token and request access**.
- A FLATPAY-DK org admin has to approve the request before the token
  works. Ping `#flatpay-lab` in Slack and someone will help.
- Once approved, copy the token (the `github_pat_...` string). Keep it
  somewhere safe — you can't view it again.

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

### 1. Open this folder in Cursor

If you used the **Open in Cursor** button on Flatpay Lab, you're already
here. Otherwise:

- Drag this folder into the Cursor window, or
- Use **File → Open Folder** in Cursor and pick this folder.

### 2. Start the prototype

In the bottom panel of Cursor, click the **Terminal** tab and paste:

```
pnpm install
pnpm dev
```

You'll see a link to `http://localhost:3000`. Click it. The placeholder
page proves the design system is working.

### 3. Tell the AI what to build

Press <kbd>⌘</kbd>+<kbd>I</kbd> in Cursor to open the AI chat. Then say
something like:

> "Build me a settlements dashboard. Show today's payout total at the
> top, a list of recent transactions below, and a 'Download report'
> button in the corner."

The AI will read this prototype's design rules (in `AGENTS.md` and
`.cursor/rules/`) and use the Flatpay design system to compose what you
asked for. You'll see the page update in your browser.

---

## When you're ready to share

1. Open **GitHub Desktop**.
2. In the *Summary* box, write a short note about what changed (e.g.
   "first version of settlements dashboard").
3. Click **Commit to main**, then **Push origin**.
4. Within about a minute, your prototype shows up on **Flatpay Lab**
   with a *Preview ↗* link. Anyone at Flatpay can click that link to
   see your work.

To update later, just save in Cursor, then push from GitHub Desktop.
The preview updates within a minute.

---

## A few things you can edit

- **`flatpay.json`** — change the `name`, `description`, and `tags` to
  match what you're actually building. The Flatpay Lab directory uses
  these.
- **Anything inside `app/`** — this is your prototype. Talk to the AI
  to change it.

## And a few things to leave alone

- `app/fonts/` and `app/fonts.ts` — the Flatpay brand fonts.
- `app/globals.css` — the design tokens.
- `next.config.ts`, `postcss.config.mjs`, `tsconfig.json`,
  `package.json` — the build setup.

If you find yourself wanting to change one of these, the AI can almost
always solve the same problem by composing existing components
differently. Ask it for that first.

---

## Where to find help

- **Component catalog**: <https://flatpay-lab-ui.vercel.app/components>
  — every component the AI can use, with examples.
- **Other prototypes**: <https://flatpay-lab.vercel.app/> — see what
  others have built, copy ideas.
- **Stuck?** Ping `#flatpay-lab` in Slack. Someone will help.
