import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * The placeholder homepage. Once you start prompting Claude Code, replace
 * this with whatever you're prototyping.
 *
 * What this page proves:
 *   • The Flatpay design system is installed (versions and counts below
 *     are read at server-render time from the package files).
 *   • Founders Grotesk, Inter Tight, and Martian Mono are wired (the H1
 *     and eyebrow show it).
 */

// Read the actual installed version from node_modules/<pkg>/package.json
// at server-render time. pnpm symlinks resolve transparently via fs, so
// this works for both npm-flat and pnpm-isolated installs.
function getInstalledVersion(pkgName: string): string {
  try {
    const manifestPath = path.join(process.cwd(), "node_modules", pkgName, "package.json");
    return JSON.parse(readFileSync(manifestPath, "utf-8")).version;
  } catch {
    return "unknown";
  }
}

// Count exported PascalCase declarations in @flatpay-dk/portal-ui's types entry —
// this matches React components and compound subcomponents (Menu, MenuItem,
// MenuSeparator, …). Hooks (lowercase) and type-only exports are skipped.
function countComponents(): number {
  try {
    const dts = readFileSync(
      path.join(process.cwd(), "node_modules", "@flatpay-dk/portal-ui", "dist", "index.d.ts"),
      "utf-8",
    );
    return dts.match(/^declare const [A-Z]\w+:/gm)?.length ?? 0;
  } catch {
    return 0;
  }
}

// Count unique CSS custom properties defined in @flatpay-dk/portal-ui's tokens
// stylesheet (color, type, spacing, radius, shadow, …). The preset re-maps
// these onto Tailwind's @theme namespace, but the base count lives here.
function countTokens(): number {
  try {
    const css = readFileSync(
      path.join(process.cwd(), "node_modules", "@flatpay-dk/portal-ui", "dist", "styles", "tokens.css"),
      "utf-8",
    );
    const matches = css.match(/--[a-z][a-z0-9-]*(?=\s*:)/gi);
    return matches ? new Set(matches).size : 0;
  } catch {
    return 0;
  }
}

export default function Home() {
  const uiVersion = getInstalledVersion("@flatpay-dk/portal-ui");
  const presetVersion = getInstalledVersion("@flatpay-dk/tailwind-preset");
  const componentCount = countComponents();
  const tokenCount = countTokens();

  return (
    <main className="mx-auto max-w-4xl px-6 pt-16 pb-24 sm:px-8 sm:pt-24">
      <p className="eyebrow text-muted-foreground">A new Flatpay portal prototype</p>
      <h1 className="mt-4 font-display uppercase text-[clamp(2.5rem,1.6rem+3vw,4.5rem)] font-bold leading-[0.95] tracking-tight">
        You&apos;re ready to build.
      </h1>
      <p className="mt-6 max-w-[55ch] text-lg leading-relaxed text-foreground/80">
        The Flatpay portal design system is live in this app. Tell Claude Code
        what you want — a settlements dashboard, a capital onboarding flow, a
        refund modal — and it will compose it from the portal components.
      </p>

      <section className="mt-10">
        <p className="eyebrow text-muted-foreground">What now</p>
        <ol className="mt-4 grid gap-2.5 text-base text-foreground/85">
          <li className="flex gap-3">
            <span className="font-mono text-muted-foreground">01</span>
            <span>
              Open this folder in Claude Code (run{" "}
              <code className="font-mono text-[14px]">claude</code> in your
              terminal, or open it from the Claude Code app).
            </span>
          </li>
          <li className="flex gap-3">
            <span className="font-mono text-muted-foreground">02</span>
            <span>
              Tell Claude what you&apos;re building. Be specific about
              merchants, screens, and data — not visual style. The system
              handles the look.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="font-mono text-muted-foreground">03</span>
            <span>
              When you like what you have, push to GitHub. Flatpay Lab
              will pick up the deployed preview automatically.
            </span>
          </li>
        </ol>
      </section>

      <section className="mt-14 rounded-2xl bg-muted/40 p-6 sm:p-8">
        <p className="eyebrow text-muted-foreground">Tip</p>
        <p className="mt-3 text-base leading-relaxed text-foreground/85">
          If Claude ever generates a component that doesn&apos;t come from{" "}
          <code className="font-mono text-[14px]">@flatpay-dk/portal-ui</code>, ask
          it to use the Flatpay equivalent instead. The full catalog is at{" "}
          <a
            href="https://fp-lab-ui.vercel.app"
            className="font-medium underline-offset-2 hover:underline"
            target="_blank"
            rel="noopener"
          >
            fp-lab-ui.vercel.app
          </a>
          .
        </p>
      </section>

      <footer className="mt-12 border-t pt-6">
        <p className="eyebrow text-muted-foreground">Installed</p>
        <p className="mt-2 font-mono text-xs text-foreground/60">
          @flatpay-dk/portal-ui v{uiVersion} · @flatpay-dk/tailwind-preset v{presetVersion}
        </p>
        <p className="mt-1 font-mono text-xs text-foreground/60">
          {componentCount} components · {tokenCount} tokens
        </p>
      </footer>
    </main>
  );
}
