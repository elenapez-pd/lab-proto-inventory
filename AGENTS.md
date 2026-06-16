# Building a Flatpay prototype

This is a Flatpay **portal** prototype — a small Next.js app meant to
demonstrate a new portal or merchant-facing product idea using
**Flatpay's portal design system**. The person you're working with is
most likely a designer or PM who is non-technical: they will describe
what they want, you build it. Treat their plain-English prompts as the spec.

> **The cardinal rule:** every visual choice is already decided by the
> design system. Compose existing components from `@flatpay-dk/portal-ui` — never
> hand-roll new visual primitives, never override colours, never
> introduce new fonts.

If a request seems to require a component that doesn't exist in
`@flatpay-dk/portal-ui`, ask the user before building it from scratch — there's
almost always an existing component that fits.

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

### Typography

- Three families. They are wired via `next/font/local` — you don't import them, you just use the utility classes:
  - `font-display` → **Founders Grotesk X Condensed** (Bold). **Restricted to two roles only**: page H1s and the single hero metric per page (a balance, an end-of-day total). Always ALL CAPS.
  - `font-sans` → **Inter Tight**. The default for everything else: H2/H3, body, eyebrows, navigation, labels, table cells, list-row metrics.
  - `font-mono` → **Martian Mono**. For code, repo paths, model names, command snippets only.
- The `.eyebrow` class (Inter Tight, uppercase, tracked) is the canonical short ALL-CAPS section label. Never hand-roll it.

### Colour

- The design system is **light, charcoal-on-off-white**. Don't add dark mode. Don't override colours.
- **Status pills carry the only chroma in the interface.** Never add a coloured background or border for decorative purposes.
- Categorical accents (`blurple`, `green`, `orange`, `pink`, `blue`, `purple`, `yellow`, `red`, `natural`) exist for content where colour groups items without ranking — calendars, project tags, label pickers. Never substitute an accent for a status role.
- **Numbers**: European format (`1.234,56`). Use `tabular-nums slashed-zero`. Negatives go orange, not red — outgoing money is normal product motion; red is reserved for errors.

### Layout & spacing

- Use the Tailwind defaults; the spacing scale is the system's spacing scale.
- Editorial whitespace: generous gaps between sections, tight groupings within. Don't pad everything to the same value.
- Cap body text at ~65–75 characters per line.

### Forbidden patterns

These are the most common AI-slop tells. Don't use them, ever:

- **No `border-left` or `border-right` greater than 1 px** as a coloured stripe on cards / list items / callouts / alerts. Use a different element structure if you want emphasis.
- **No gradient text** (`background-clip: text` with a gradient fill). Use a solid colour and weight contrast for emphasis instead.
- **No glassmorphism** (blur effects, glass cards, glow borders used decoratively).
- **No card grids** of identical rectangles for content lists. Use a typographic list with hairline dividers.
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
