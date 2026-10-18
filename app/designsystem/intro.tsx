"use client";

import { Paragraph } from "@flatpay-dk/designsystem";

export type PackageInfo = { name: string; version: string; components: number };

const LINK = "font-medium underline underline-offset-2 hover:no-underline";

const STEPS = [
  {
    title: "Build",
    body: (
      <>
        Describe a portal page to Claude Code, for example &ldquo;a settlements
        overview with a filterable table and summary boxes&rdquo;. It composes
        the page from <code>@flatpay-dk/designsystem</code> first, then{" "}
        <code>@flatpay-miscellaneous/proto-portal-kit</code> where the design
        system has no equivalent.
      </>
    ),
  },
  {
    title: "Read the docs",
    body: (
      <>
        Use the Flatpay Portal Storybook MCP and the design-flatpay-dev MCP for
        component documentation. Install them from{" "}
        <a href="https://plugins.flatpay.dev/" target="_blank" rel="noopener" className={LINK}>
          plugins.flatpay.dev
        </a>
        .
      </>
    ),
  },
  {
    title: "Publish",
    body: (
      <>
        Publish when you are ready. Instructions are in{" "}
        <a
          href="https://prototypes.flatpay.dev/getting-started"
          target="_blank"
          rel="noopener"
          className={LINK}
        >
          prototypes.flatpay.dev/getting-started
        </a>
        .
      </>
    ),
  },
];

export function Intro({ packages }: { packages: ReadonlyArray<PackageInfo> }) {
  return (
    <div className="flex flex-col gap-10 pb-12">
      <ol className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
        {STEPS.map((step, i) => (
          <li
            key={step.title}
            className="flex flex-col gap-2 rounded-lg border border-grey-250 p-5 text-sm leading-relaxed [&_code]:font-mono [&_code]:text-xs"
          >
            <Paragraph label={`${i + 1}. ${step.title}`} size="md" weight="semibold" color="black" />
            <p className="m-0">{step.body}</p>
          </li>
        ))}
      </ol>

      <section aria-label="Installed packages" className="flex flex-col gap-3">
        <Paragraph label="Installed packages" size="sm" weight="semibold" color="black" />
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
          {packages.map((pkg) => (
            <li
              key={pkg.name}
              className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-lg border border-grey-250 px-5 py-4"
            >
              <span className="font-mono text-sm">
                {pkg.name} <span className="text-grey-500">v{pkg.version}</span>
              </span>
              <span className="text-sm">{pkg.components} components</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
