# Building a Flatpay portal prototype (Claude Code)

The full set of agent instructions for this prototype lives in
[`AGENTS.md`](./AGENTS.md). Read it before generating any UI.

The TL;DR for Claude Code specifically:

- This is a Flatpay **portal** prototype. **Compose existing components from
  `@flatpay-dk/designsystem` rather than hand-rolling new visual primitives.**
  Always prefer it (and its styles) over
  `@flatpay-miscellaneous/proto-portal-kit`; use the kit only when
  `designsystem` has no equivalent. Before building,
  use the "Flatpay Portal Storybook" MCP (`docs-list`, `docs-show`,
  `docs-show-story`) to read when and how to use each component, and verify
  its props. Never assume a prop exists.
- The user is most likely a designer or PM. They describe what they want
  in plain English; you build it. Don't ask them about visual style —
  the system handles it.
- Don't touch `app/fonts.ts`, `app/fonts/`, `app/globals.css`,
  `next.config.ts`, `postcss.config.mjs`, or `tsconfig.json` without
  explicit permission.
- Component reference: <https://design.flatpay.dev/components>.

See `AGENTS.md` for the canonical rules — typography, colour, forbidden
patterns, what to compose with.
