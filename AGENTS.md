# Building a Flatpay prototype

This is a Flatpay **portal** prototype — a small Next.js app meant to
demonstrate a new portal or merchant-facing product idea using
**Flatpay's portal design system**. The person you're working with is
most likely a designer or PM who is non-technical: they will describe
what they want, you build it. Treat their plain-English prompts as the spec.

> **The cardinal rule:** every visual choice is already decided by the
> design system. Compose existing components from `@flatpay-dk/designsystem`
> first, then `@flatpay-miscellaneous/proto-portal-kit` — never hand-roll new
> visual primitives, never override colours, never introduce new fonts.

If a request seems to require a component that doesn't exist in either
package, ask the user before building it from scratch — there's almost
always an existing component that fits.

---

## Two packages: always prefer `@flatpay-dk/designsystem`

`@flatpay-dk/designsystem` is the official component package, supported by
Flatpay engineering. `@flatpay-miscellaneous/proto-portal-kit` builds on it
(it depends on the designsystem) and adds what the designsystem doesn't have
yet: formatting helpers, metrics and charts, the filter pattern, overlays
(`Sheet`, `Drawer`), navigation pieces and landing-page blocks.

- **Always prefer `@flatpay-dk/designsystem`** for components and styles.
  Its stylesheet (`@flatpay-dk/designsystem/styles.css`) is imported in
  `app/globals.css`.
- **Only fall back to `@flatpay-miscellaneous/proto-portal-kit`** when
  `designsystem` has no equivalent (for example `Sheet`, `Drawer`,
  `Card`, `Chart`, `Pagination`, `Tabs`, `MetricCard`, the `FilterBar`
  pattern, or `formatCurrency`).
  Say so to the user when you do.
- When both packages export the same name, use the `designsystem` one. If
  you must import both, alias the kit one
  (`import { Link as KitLink } from …`).
- Before using a `designsystem` component or prop, check the "Flatpay Portal
  Storybook" MCP (see the next section). Never assume a prop exists. The
  Storybook can be ahead of the installed version, so it sometimes documents
  components the installed version doesn't export (e.g. `Pagination`). Grep
  `node_modules/@flatpay-dk/designsystem/dist/index.d.ts` before relying on
  one, and until the designsystem ships it, use the `proto-portal-kit`
  version and its types, not the Storybook props.
- For `proto-portal-kit`, use the design-system MCP (`list_components`,
  `get_component`, `get_pattern`, `search_design_system`, with
  `version: "10"`), and check the installed types in
  `node_modules/@flatpay-miscellaneous/proto-portal-kit/dist/index.d.ts`.
- **`designsystem` overrules the kit on styling.** `app/globals.css`
  restates the designsystem's base look (white background, `#575757` body
  text, 14px) after both stylesheets so it wins over the kit's Tailwind
  defaults. Don't add kit-specific colour, background or type overrides to
  counter it.
- The "Hard rules" below are written for `designsystem`. Use `docs-list` on
  the Storybook MCP for the full `designsystem` catalog.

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
   you reach for `proto-portal-kit` or build something new.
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

Everything you need is already installed. Import from the two packages:

```tsx
import { Button, Page, DataTable, /* … */ } from "@flatpay-dk/designsystem";
import { Card, MetricCard, Sheet, formatCurrency, /* … */ } from "@flatpay-miscellaneous/proto-portal-kit";
```

**`@flatpay-dk/designsystem`** (non-exhaustive):

- **Actions**: `Button`, `IconButton`, `Dropdown`, `Popover`, `PopoverTrigger`, `PopoverContent`
- **Forms**: `Input`, `TextArea`, `Select`, `Combobox`, `DatePicker`, `Checkbox`, `Switch`, `RadioGroup`, `Slider`, `FileUpload`, `LanguageSelect`, and the react-hook-form wrappers `FormInput`, `FormSelect`, `FormCombobox`, `FormDatePicker`, `FormSwitch`, `FormTextArea`, `FormRadioGroup`
- **Text & structure**: `Heading`, `Paragraph`, `Markdown`, `SectionHeader`, `Divider`, `Icon`, `Accordion`, `AccordionItem`
- **Overlays & summaries**: `Modal`, `FormModal`, `SummaryBox`
- **Status & feedback**: `Badge`, `Tag`, `Banner`, `Toast`, `ToastContainer`, `Tooltip`, `Skeleton`, `Spinner`, `Stepper`
- **Layout**: `Page` (`Page.Header`, `Page.Title`, `Page.Actions`, `Page.Body`, `Page.Footer`), `PageHeader`, `PageLayout`
- **Tables**: `DataTable`, `IndexTable`, `TableCell` (`TableCell.Amount`, …), `BulkActionContainer`

**`@flatpay-miscellaneous/proto-portal-kit`** (non-exhaustive):

- **Formatting**: `Currency`, `DateTime`, `DateTimeRange`, `Duration`, and the helpers `formatCurrency`, `formatDateTime`, `formatDateLong`, `formatDateNumeric`, `formatDateRange`, `formatDuration`, `formatRelativeTime`
- **Identity & links**: `Avatar`, `AvatarGroup`, `TransferAvatar`, `Link`, `CopyField`, `FlatpayLogo`, `FlatpayMarque`
- **Metrics & data display**: `MetricCard`, `MetricsGroup`, `Chart`, `Card` (with `CardHeader`, `CardTitle`, `CardContent`, …), `DataRow`, `DetailField`, `Timeline`, `TransferGroup`, `TransferRow`, `Faq`, `FaqItem`
- **Navigation**: `Tabs`, `Tab`, `SegmentedControl`, `Pagination`, `Search`, `NavCard`
- **Filters**: `FilterBar`, `MobileFilterBar`, `FilterDrawer`, `FilterSearchField`, `FiltersIconButton`, `ColumnsMenu`
- **Overlays & feedback**: `Sheet`, `Drawer` (each with `…Header`, `…Body`, `…Footer`), `CoachMark`, `SuccessScreen`
- **Landing blocks**: `Hero`, `CallToAction`, `PartnerBlock`, `StatementBlock`, `Testimonial`

The home page of this app (`/`) renders every component live, in two sections:
designsystem first, then proto-portal-kit.

Every `designsystem` component is documented in the Storybook MCP, and the
public docs are at <https://design.flatpay.dev/components>. If you're unsure
which to use, check the docs — they include props, anatomy, and best
practices for each one.

---

## Hard rules

These apply to everything you build. Styling comes from
`@flatpay-dk/designsystem`; where `proto-portal-kit` is used as a fallback, it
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
<Page layout="default">
  <Page.Header>
    <PageHeader title="Settlements" description="Today's payouts." />
  </Page.Header>
  <Page.Body>
    <SectionHeader title="By terminal" variant="h2" />
    <DataTable table={table} />
  </Page.Body>
</Page>

// Bad — hand-rolled everything, ignores the system
<div className="bg-gray-50 p-8 rounded-xl shadow-md">
  <h1 className="text-3xl font-bold">Settlements</h1>
  …
</div>
```

For form inputs, **use the designsystem's `Input`, `Select` and the `Form*`
wrappers** (when you use react-hook-form) rather than a bare `<input>`. For
money, show values with `formatCurrency(value, "DKK")` from
`proto-portal-kit`.

For interactive surfaces, **prefer the designsystem's `Modal` and the
kit's `Sheet` and `Drawer` components** over hand-rolled overlays. They handle focus trap, scroll lock, and
return-focus-on-close correctly.

**Dates and ranges**: use the designsystem `DatePicker` for every date input.
Pass `variant="single"` for one date and `variant="range"` (optionally with
`rangeLimit`) for a period. The kit's `DateRangePicker` and `DateFilterPicker`
were removed in v11, so don't look for them.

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
and `ColumnsMenu` from `@flatpay-miscellaneous/proto-portal-kit`. Switch
between them with responsive Tailwind classes (`md:`), because the kit doesn't
ship a `useMediaQuery` hook. `FilterDrawer` and the dropdown `ColumnsMenu`
are absolutely positioned, so give them a `relative` parent or they stick to
the page edge. **Don't** build a chevron-prev/next stepper
+ a free-floating `Select` + a separate `MenuTrigger` for column
toggles — that loses the search field, the applied-filter chip
strip, the mobile bottom-sheet, and every keyboard-shortcut the real
pattern wires.

If the pattern doc on design.flatpay.dev describes a
composition different from what you'd build by reflex, **follow the
doc**, even if your reflex version is shorter.

---

## Start fresh: remove the demo on the first prompt

The starter ships with a component showcase. It's a demo of the packages,
not part of the user's prototype. Before building anything for the user's
first request:

1. Delete `app/designsystem/` (the showcase, its table of contents, i18n
   setup and the portal-kit examples) and `app/navigation-demo/`.
2. Replace `app/page.tsx` with a minimal page for what the user asked for.
   It must not import anything from the deleted folders, and the
   `readFileSync` version/component-count code goes with them.
3. Leave `app/layout.tsx`, `app/fonts.ts`, `app/fonts/`, `app/globals.css`
   and `app/icon.svg` alone (see below).
4. Run `pnpm typecheck` to confirm nothing still references the deleted files.

Do this without asking, and skip it only if `app/designsystem/` is already
gone. Don't remove the showcase from the starter repo itself unless the user
says they're working on the starter, not a prototype built from it.

If you need to see how a component looks or what its props are, use the
Storybook MCP (see above), not the showcase.

---

## What you can change

- **Anything inside `app/`** (the prototype's pages and routes).
- **`flatpay.json`** — update `name`, `description`, `tags`, `status`, `screenshots` as the prototype evolves. The browser tab title is derived from `name` (default `"Untitled prototype"` → `"Flatpay Prototype"`; any other value → `"{name} - Flatpay"`), and the meta description is derived from `description`. Don't change `slug` after the first commit; it's the URL key.

## What you must NOT change

- **`app/layout.tsx`** — the brand-font wiring lives here. The local
  `./fonts` import (founders + interTight + martianMono) and the
  `next/font/google` Material Symbols loader are intentional. Do not
  swap the local `./fonts` import for
  `@flatpay-miscellaneous/proto-portal-kit/fonts` — the published package
  only exposes Inter Tight + Martian Mono; Founders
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
  `@source` lines; the forms
  `@source "../node_modules/@flatpay-miscellaneous/proto-portal-kit"` and
  `@source "../node_modules/@flatpay-dk/designsystem"` are required
  (Tailwind v4 silently drops paths matching the `.gitignore` `dist/` entry,
  so do NOT point at a path containing `/dist/`).
- **`next.config.ts`**, **`postcss.config.mjs`**, **`tsconfig.json`** — leave them alone unless the user explicitly asks you to change build behaviour.
- **The `package.json` dependencies on `@flatpay-dk/designsystem`, `@flatpay-miscellaneous/proto-portal-kit`, `next`, `react`, or `react-dom`** — these are pinned to versions tested against the system.

If the user asks for something that requires changing one of those files,
push back and explain why. Almost every "I need to change globals.css"
request can be solved by composing existing components differently.

---

## Building a page from a Figma design

When the user gives you Figma URLs, follow this order. Don't skip steps.

### Before writing code

1. **Check the tools.** If the Figma MCP asks for authentication, send the
   user the link and wait. Then load the `figma-design-to-code` skill before
   calling `get_design_context`.
2. **Read every frame.** Call `get_design_context` for each URL. If a frame's
   output is too large, `get_screenshot` plus `get_metadata` and a read of the
   saved output still gives you the structure and text. Treat the returned
   code as a reference to adapt, not as code to paste.
3. **Look at the screenshots** and note which frame is desktop and which is
   mobile.
4. **Map every element to a component *before* building.** Check in this
   order:
   a. Storybook MCP (`docs-list`, then `docs-show`) for
      `@flatpay-dk/designsystem`.
   b. The proto-portal-kit docs via the design-system MCP (`list_components`,
      `get_component`, `get_pattern`, `search_design_system`). Pass
      `version: "10"` and use the docs' spaced names ("Metrics Group", not
      "MetricsGroup").
   c. The installed types, as the source of truth for props:
      `node_modules/@flatpay-dk/designsystem/dist/index.d.ts` and
      `node_modules/@flatpay-miscellaneous/proto-portal-kit/dist/index.d.ts`.
      The docs sometimes describe components or hooks the installed version
      doesn't ship (e.g. `NavigationPage`, `useMediaQuery`), so grep the
      installed package before relying on a doc.
5. **Report gaps and stop.** If something in the design has no matching
   component, or the closest one behaves differently from the design, tell the
   user which element and why, and ask how to handle it. Do this before
   building. Use your own judgment only after they answer.
6. In plan mode, write the mapping table and the gap decisions into the plan.

### While building

- Compose from `designsystem`, then `proto-portal-kit`. Reuse built-in pieces
  before making your own. For example, `DataTable` already includes the
  pagination footer, its cells take `mobileSecondary` for the second line on
  mobile, and it needs a column with `meta: { isMobileColumn: true }`.
- The page is one responsive layout, not two. Switch with Tailwind responsive
  classes (`md:`), not JS breakpoints.
- Use only tokens and component props for colour and type. Tailwind classes
  work only if they already exist in the compiled package CSS. Your own `ui:*`
  classes will not be generated, so prefer component props.
- Money uses `formatCurrency(value, "DKK")` from proto-portal-kit. Don't use
  `TableCell.Amount` if the design shows "kr", because it prints "DKK".
- Components that read `localStorage` need the page rendered client-only
  (`dynamic(() => import(...), { ssr: false })`), plus an i18n init like
  `app/designsystem/i18n.ts`. Put the design's copy for the built-in strings
  in that file.
- Don't ship UI that does nothing. If a control is visual-only because it
  can't do more, list it in your final summary.
- Never edit `fonts.ts`, `layout.tsx`, `globals.css`, `next.config.ts`,
  `postcss.config.mjs` or `tsconfig.json`.

### Typography check (mandatory)

The page H1 must render in **Founders Grotesk Bold**. After opening the page
in the browser:

- `getComputedStyle(document.querySelector("h1")).fontFamily` starts with
  `founders`, not `FoundersGroteskXBold` or a system font.
- `document.fonts` shows `founders 700` with status `loaded`.

If it fails, `--ui-font-display` isn't mapped to `var(--font-display)`. Don't
change heading markup or add a font. Tell the user the template needs the
`:root` mapping in `globals.css`.

### Verify before saying it's done

1. `pnpm typecheck` and `pnpm build` both pass.
2. Start the dev server. If port 3002 is taken, check `lsof -ti :3002` and its
   working directory. It may be another project's server, so don't kill it.
   Pick a free port instead.
3. Screenshot desktop (1512px wide) and mobile (375px wide) and compare each
   against the matching Figma `get_screenshot`.
4. Exercise every interactive control you wired up (filters, steppers, menus
   and so on) and confirm the console has no errors.
5. Final summary: what you built, the components you used, every place you
   differed from the design, and every control that is visual-only.

---

## When in doubt

1. Read the relevant component's documentation page at
   `https://design.flatpay.dev/components/<group>/<component>`.
2. Look at the seeded prototypes in the directory at
   `https://prototypes.flatpay.dev/` for examples of what good looks like.
3. Ask the user to clarify scope rather than invent visual choices.

The system is opinionated for a reason. Trust it.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
