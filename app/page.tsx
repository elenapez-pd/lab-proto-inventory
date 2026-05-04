import { execSync } from "node:child_process";
import { Button, StatusPill } from "@flatpay-lab/ui";

/**
 * The placeholder homepage. Once you start prompting the AI, replace this
 * with whatever you're prototyping.
 *
 * What this page proves:
 *   • The Flatpay design system is wired (the H1 below is Founders Grotesk,
 *     the body is Inter Tight, the eyebrow is set in the system style).
 *   • Buttons, status pills, and other components from @flatpay-lab/ui work
 *     out of the box — no extra setup.
 *   • The colour, spacing, and radius tokens are live.
 *
 * The "Open it on your machine" buttons below read the local folder path
 * and the Git remote at server-render time, so they're correct without
 * any per-prototype configuration. Cursor's deeplink protocol opens the
 * folder; the GitHub link goes to the repo's web view.
 *
 * Don't keep this layout. Talk to Cursor / your AI editor and tell it
 * what to build. Press ⌘+I in Cursor to open the AI chat.
 */

interface RepoInfo {
  cursorHref: string;
  githubUrl: string | null;
  cwd: string;
}

function getRepoInfo(): RepoInfo {
  // process.cwd() is where the dev server was started; we trust it's the
  // project root because that's where `pnpm dev` runs from.
  const cwd = process.cwd();
  const cursorHref = `cursor://file${cwd}`;

  // Read the Git origin URL on the server. If the prototype isn't a git
  // repo (rare — the wizard always creates one), the GitHub button just
  // hides itself.
  let githubUrl: string | null = null;
  try {
    const remote = execSync("git remote get-url origin", {
      cwd,
      encoding: "utf-8",
      stdio: ["pipe", "pipe", "ignore"],
    }).trim();
    // Normalise the two common forms:
    //   git@github.com:owner/repo.git → https://github.com/owner/repo
    //   https://github.com/owner/repo.git → https://github.com/owner/repo
    githubUrl = remote
      .replace(/^git@github\.com:/, "https://github.com/")
      .replace(/\.git$/, "");
  } catch {
    githubUrl = null;
  }

  return { cursorHref, githubUrl, cwd };
}

export default function Home() {
  const { cursorHref, githubUrl, cwd } = getRepoInfo();

  return (
    <main className="mx-auto max-w-4xl px-6 pt-16 pb-24 sm:px-8 sm:pt-24">
      <p className="eyebrow text-muted-foreground">A new Flatpay prototype</p>
      <h1 className="mt-4 font-display uppercase text-[clamp(2.5rem,1.6rem+3vw,4.5rem)] font-bold leading-[0.95] tracking-tight">
        You&apos;re ready to build.
      </h1>
      <p className="mt-6 max-w-[55ch] text-lg leading-relaxed text-foreground/80">
        The Flatpay design system is live in this app. Open the AI chat in
        your editor and describe what you want — a settlements dashboard, a
        capital onboarding flow, a refund modal — the AI will compose it
        from the components below.
      </p>

      {/* Open it on your machine — quick deeplinks so the user doesn't
          have to leave the browser to start working. */}
      <section className="mt-10 flex flex-wrap items-center gap-3">
        <a
          href={cursorHref}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-foreground px-4 text-sm font-semibold text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9EB7FF] focus-visible:ring-offset-2"
        >
          Open in Cursor
          <ArrowOut tone="background" />
        </a>
        {githubUrl ? (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-foreground/20 bg-background px-4 text-sm font-semibold text-foreground transition-colors hover:border-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9EB7FF] focus-visible:ring-offset-2"
          >
            View on GitHub
            <ArrowOut tone="foreground" />
          </a>
        ) : null}
        <p className="ml-1 text-[12px] text-foreground/55">
          <code className="font-mono">{cwd}</code>
        </p>
      </section>

      <section className="mt-12 border-t pt-10">
        <p className="eyebrow text-muted-foreground">Three signs the system is wired</p>

        {/* Sign #1 — typography */}
        <div className="mt-6 grid gap-2 border-b pb-6">
          <p className="text-sm font-medium text-muted-foreground">Typography</p>
          <p className="text-base text-foreground/85">
            Headings render in <span className="font-display uppercase font-bold">Founders Grotesk</span>,
            body text is <span className="font-medium">Inter Tight</span>, and code like{" "}
            <code className="font-mono text-[14px]">pnpm dev</code> is set in Martian Mono.
          </p>
        </div>

        {/* Sign #2 — components */}
        <div className="mt-6 grid gap-3 border-b pb-6">
          <p className="text-sm font-medium text-muted-foreground">Components</p>
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="tertiary">Tertiary</Button>
            <StatusPill status="building" />
            <StatusPill status="demo-ready" />
          </div>
        </div>

        {/* Sign #3 — what to do next */}
        <div className="mt-6">
          <p className="text-sm font-medium text-muted-foreground">What now</p>
          <ol className="mt-3 grid gap-2.5 text-base text-foreground/85">
            <li className="flex gap-3">
              <span className="font-mono text-muted-foreground">01</span>
              <span>
                Press <kbd className="rounded border bg-muted/40 px-1.5 py-0.5 font-mono text-[12px]">⌘ I</kbd>
                {" "}in Cursor (or your AI editor) to open the chat.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-muted-foreground">02</span>
              <span>
                Tell the AI what you&apos;re building. Be specific about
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
        </div>
      </section>

      <section className="mt-14 rounded-2xl bg-muted/40 p-6 sm:p-8">
        <p className="eyebrow text-muted-foreground">Tip</p>
        <p className="mt-3 text-base leading-relaxed text-foreground/85">
          If the AI ever generates a component that doesn&apos;t come from{" "}
          <code className="font-mono text-[14px]">@flatpay-lab/ui</code>, ask
          it to use the Flatpay equivalent instead. The full catalog is at{" "}
          <a
            href="https://flatpay-lab-ui.vercel.app"
            className="font-medium underline-offset-2 hover:underline"
            target="_blank"
            rel="noopener"
          >
            flatpay-lab-ui.vercel.app
          </a>
          .
        </p>
      </section>
    </main>
  );
}

function ArrowOut({ tone }: { tone: "foreground" | "background" }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={
        tone === "background" ? "shrink-0 text-background/70" : "shrink-0 text-foreground/55"
      }
    >
      <path
        d="M5 11l6-6M5 5h6v6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
