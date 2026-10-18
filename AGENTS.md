# Building a Flatpay prototype

This is a Flatpay **portal** prototype — a small Next.js app meant to
demonstrate a new portal or merchant-facing product idea using
**Flatpay's portal design system**. The person you're working with is
most likely a designer or PM who is non-technical: they will describe
what they want, you build it. Treat their plain-English prompts as the spec.

> **The cardinal rule:** every visual choice is already decided by the
> design system. Compose existing components from `@flatpay-dk/designsystem`
> (preferred) or `@flatpay-dk/portal-ui` — never hand-roll new visual
> primitives, never override colours, never introduce new fonts.

If a request seems to require a component that doesn't exist in either
package, ask the user before building it from scratch — there's almost
always an existing component that fits.

---

## Two packages: always prefer `@flatpay-dk/designsystem`

`@flatpay-dk/designsystem` is the official component package, supported by
Flatpay engineering. `@flatpay-dk/portal-ui` is the older prototyping
system that it is gradually replacing.

- **Always prefer `@flatpay-dk/designsystem`** for components and styles.
  Its stylesheet (`@flatpay-dk/designsystem/styles.css`) is imported in
  `app/globals.css`.
- **Only fall back to `@flatpay-dk/portal-ui`** when `designsystem` has no
  equivalent (for example `Modal`, `Drawer`, `Card`, `Chart`, `DatePicker`,
  `Combobox`, `Pagination`, `MoneyField`, or the `FilterBar` pattern). Say so
  to the user when you do.
- When both packages export the same name (`Button`, `Page`, `Badge`,
  `Select`, …), use the `designsystem` one. If you must import both, alias
  the `portal-ui` one (`import { Button as PortalButton } from …`).
- Before using a `designsystem` component or prop, check the "Flatpay Portal
  Storybook" MCP (see the next section). Never assume a prop exists.
- **`designsystem` overrules `portal-ui` on styling.** `app/globals.css`
  restates the designsystem's base look (white background, `#575757` body
  text, 14px) after both stylesheets so it wins over the `tailwind-preset`
  defaults. Don't add `portal-ui`-specific colour, background or type
  overrides to counter it.
- The "Hard rules" below are written for `designsystem`. The component catalog
  under "What you have to work with" still lists `portal-ui` components only;
  use `docs-list` on the Storybook MCP for the `designsystem` catalog.

---

## Use the Storybook MCP for every `designsystem` component

The "Flatpay Portal Storybook" MCP (configured in `.mcp.json`) serves the
official docs for `@flatpay-dk/designsystem`: when to use each component,
how to use it, its props, and example stories. It is the source of truth.
Don't rely on memory, on the type definitions alone, or on what a similarly
named component does in another library.

Before building any screen, or adding or changing a `designsystem`
component:

1. **`docs-list`** — call once at the start of the task to see every
   available component and docs ID. Use it to pick the right component for
   the job, including checking whether `designsystem` already has one before
   you reach for `portal-ui` or build something new.
2. **`docs-show`** — for each component you plan to use, fetch its docs by
   ID. Read when to use it (and when not to), its props, and the example
   stories. Only use props that are documented there.
3. **`docs-show-story`** — fetch a specific story when the component docs
   don't show the variant or composition you need.

Rules:

- Only use IDs returned by `docs-list`. Never guess an ID.
- Never use a prop that isn't documented or shown in a story. If you need
  something that isn't there, tell the user rather than inventing it.
- Follow the documented usage guidance, even when a different composition
  would be shorter.
- If the MCP is unavailable (for example it needs re-authenticating via
  `/mcp`), tell the user and ask before continuing without it.

---

## What you have to work with

Everything you need is already imported via a single workspace package.

```tsx
import { Button, StatusPill, Card, Faq, /* … */ } from "@flatpay-dk/portal-ui";
```

The catalog of available components includes (non-exhaustive):

- **Actions**: `Button`, `ButtonGroup`, `Menu`, `MenuTrigger`, `MenuContent`, `MenuItem`, `MenuItemRadio`
- **Forms**: `TextField`, `MoneyField`, `EmailField`, `UrlField`, `PasswordField`, `NumberField`, `SearchField`, `Search`, `TextArea`, `Select`, `Combobox`, `Checkbox`, `Switch`, `RadioCard`, `RadioCardGroup`, `FileUpload`, `DatePicker`, `DateRangePicker`, `TimePicker`, `SegmentedControl`
- **Data display**: `Badge`, `StatusPill`, `RiskBadge`, `Indicator`, `Card`, `Section`, `Divider`, `Faq`, `FaqItem`, `Pagination`, `ProgressBar`, `Spinner`, `Tooltip`, `Link`, `Chart`, `SummaryBox`
- **Layout & overlays**: `Page`, `PageHeader`, `PageBody`, `PageStickyFooter`, `Modal`, `Drawer`
- **Tables**: `Table`, `EditableTable`
- **Brand**: `FlatpayLogo`, `FlatpayMarque`

Every component is documented at <https://design.flatpay.dev/components>. If you're unsure which to use, check the docs — they include props, anatomy, and best practices for each one.

---

## Hard rules

These apply to everything you build. Styling comes from
`@flatpay-dk/designsystem`; where `portal-ui` is used as a fallback, it
inherits the same rules.

### Typography

- Use the designsystem's `Heading` (`variant` `h1`–`h6`) and `Paragraph`
  components for text, not raw `<h1>`/`<p>` with hand-picked sizes.
- The default face is **Inter Tight**, set by the designsystem stylesheet
  (`--ui-font-sans`). Body text is 14px. Don't import or introduce other
  fonts. The font wiring lives in `app/fonts.ts` and `app/layout.tsx`, which
  are locked.
- `font-mono` (Martian Mono) is for code, repo paths, model names and command
  snippets only.
- If you need a type size, weight or spacing the components don't offer, use
  the designsystem tokens (`--ui-text-*`, `--ui-font-weight-*`,
  `--ui-spacing`) rather than arbitrary values.

### Colour

- The look is **light**: white background, `#575757` body text. Don't add
  dark mode.
- Take colours from the designsystem tokens (`--ui-color-*`: `grey`, `light`,
  `dark`, `red`, `orange`, `yellow`, `green`, `blue`, `lightblue`, `blurpel`)
  or from component props (`Badge`, `Tag`, `Banner`, `Button` variants). Never
  hard-code hex values or invent new colours.
- Colour carries meaning. Use it for status and feedback (`Badge`, `Tag`,
  `Banner`, `Toast`), not decoration. Never add a coloured background or
  border just to make a section stand out.
- Red is for errors. Outgoing money and negative numbers are normal product
  motion and go **orange**, not red.

### Numbers

- European format (`1.234,56`). Use `tabular-nums slashed-zero` so columns
  line up.

### Layout & spacing

- Use the Tailwind defaults; the spacing scale is the system's spacing scale.
- Build pages with `Page`, `PageHeader` and `SectionHeader` rather than ad-hoc
  wrappers.
- Editorial whitespace: generous gaps between sections, tight groupings within.
  Don't pad everything to the same value.
- Cap body text at ~65–75 characters per line.

### Icons

- Use the designsystem `Icon` and `IconButton` with icons from `react-icons`.
  `IconButton` needs a translated `label` for its accessible name.

### Forbidden patterns

These are the most common AI-slop tells. Don't use them, ever:

- **No `border-left` or `border-right` greater than 1 px** as a coloured stripe on cards / list items / callouts / alerts. Use a different element structure if you want emphasis.
- **No gradient text** (`background-clip: text` with a gradient fill). Use a solid colour and weight contrast for emphasis instead.
- **No glassmorphism** (blur effects, glass cards, glow borders used decoratively).
- **No card grids** of identical rectangles for content lists. Use a typographic list with hairline dividers, or a `DataTable`/`IndexTable`.
- **No "Coming Soon" hero sections** or other marketing chrome on internal tools.
- **No drop shadows on rounded rectangles** as a stand-in for design. Use full borders or background tints instead.
- **No icon-above-every-heading** templated shapes.
- **No purple-on-dark or cyan-on-dark** AI-aesthetic colour palettes.

---

## What "use Flatpay components" means in practice

When the user asks for a screen, your default move is to compose it from
the highest-level building blocks first, then drop down only when needed.

```tsx
// Good — composed from layout + content components
<Page variant="main" width="medium">
  <PageHeader title="Settlements" description="Today's payouts." />
  <PageBody>
    <Section title="By terminal">
      <Table columns={…} rows={…} />
    </Section>
  </PageBody>
</Page>

// Bad — hand-rolled everything, ignores the system
<div className="bg-gray-50 p-8 rounded-xl shadow-md">
  <h1 className="text-3xl font-bold">Settlements</h1>
  …
</div>
```

For form inputs, **always use the typed wrappers** (`MoneyField`,
`EmailField`, `UrlField`, etc.) before reaching for the generic
`TextField` — they carry the right input mode, validation hooks, and
locale formatting.

For interactive surfaces, **prefer the Modal and Drawer components**
over hand-rolled overlays. They handle focus trap, scroll lock, and
return-focus-on-close correctly.

## Patterns: use them, don't reinvent them

Before building any composite UI — a filter rail, a settings page, a
dashboard layout — **read the relevant pattern doc first**:

- Filters / search / column toggle → https://design.flatpay.dev/patterns/filters
- All other patterns → https://design.flatpay.dev/patterns

Patterns are the canonical, designed-and-shipped composition of
multiple components for a recurring problem. The system exposes the
exact components the pattern expects you to use. **Do not** assemble
your own version from raw primitives.

Concrete example — **filters**: the canonical pattern uses
`FilterBar` (desktop), `MobileFilterBar` + `FilterDrawer` (mobile),
and `ColumnsMenu` from `@flatpay-dk/portal-ui`, plus `useMediaQuery` from
`@flatpay-dk/portal-ui/hooks`. **Don't** build a chevron-prev/next stepper
+ a free-floating `Select` + a separate `MenuTrigger` for column
toggles — that loses the search field, the applied-filter chip
strip, the mobile bottom-sheet, and every keyboard-shortcut the real
pattern wires.

If the pattern doc on design.flatpay.dev describes a
composition different from what you'd build by reflex, **follow the
doc**, even if your reflex version is shorter.

---

## What you can change

- **Anything inside `app/`** (the prototype's pages and routes).
- **`flatpay.json`** — update `name`, `description`, `tags`, `status`, `screenshots` as the prototype evolves. The browser tab title is derived from `name` (default `"Untitled prototype"` → `"Flatpay Prototype"`; any other value → `"{name} - Flatpay"`), and the meta description is derived from `description`. Don't change `slug` after the first commit; it's the URL key.

## What you must NOT change

- **`app/layout.tsx`** — the brand-font wiring lives here. The local
  `./fonts` import (founders + interTight + martianMono) and the
  `next/font/google` Material Symbols loader are intentional. Do not
  swap the local `./fonts` import for `@flatpay-dk/portal-ui/fonts` — the
  published package only exposes Inter Tight + Martian Mono; Founders
  Grotesk Condensed (the display H1 font) is local-only because it's
  brand-licensed. The `metadata` export reads `title` and `description`
  from `flatpay.json` — leave that wiring alone; update `flatpay.json`
  instead.
- **`app/icon.svg`** — the Flatpay marque used as the browser favicon.
  Next.js App Router picks it up via the file-based icon convention.
  Leave it in place; don't add a `<link rel="icon">` to `layout.tsx`.
- **`app/fonts.ts`** or anything in `app/fonts/` — the brand fonts are pinned.
- **`app/globals.css`** — design tokens, `@source` paths, and the
  Material Symbols icon-font CSS rule are wired here. Don't change the
  `@source` line; the form `@source "../node_modules/@flatpay-dk/portal-ui"`
  is required (Tailwind v4 silently drops paths matching the
  `.gitignore` `dist/` entry, so do NOT point at a path containing
  `/dist/`).
- **`next.config.ts`**, **`postcss.config.mjs`**, **`tsconfig.json`** — leave them alone unless the user explicitly asks you to change build behaviour.
- **The `package.json` dependencies on `@flatpay-dk/portal-ui`, `next`, `react`, or `react-dom`** — these are pinned to versions tested against the system.

If the user asks for something that requires changing one of those files,
push back and explain why. Almost every "I need to change globals.css"
request can be solved by composing existing components differently.

---

## When in doubt

1. Read the relevant component's documentation page at
   `https://design.flatpay.dev/components/<group>/<component>`.
2. Look at the seeded prototypes in the directory at
   `https://prototypes.flatpay.dev/` for examples of what good looks like.
3. Ask the user to clarify scope rather than invent visual choices.

The system is opinionated for a reason. Trust it.
