# Building a Flatpay prototype (Claude Code)

The full set of agent instructions for this prototype lives in
[`AGENTS.md`](./AGENTS.md). Read it before generating any UI.

The TL;DR for Claude Code specifically:

- This is a Flatpay prototype. **Compose existing components from
  `@flatpay-lab/ui` rather than hand-rolling new visual primitives.**
- The user is most likely a designer or PM. They describe what they want
  in plain English; you build it. Don't ask them about visual style —
  the system handles it.
- Don't touch `app/fonts.ts`, `app/fonts/`, `app/globals.css`,
  `next.config.ts`, `postcss.config.mjs`, or `tsconfig.json` without
  explicit permission.
- Component reference: <https://flatpay-lab-ui.vercel.app/components>.

See `AGENTS.md` for the canonical rules — typography, colour, forbidden
patterns, what to compose with.
