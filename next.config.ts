import { readFileSync } from "node:fs";
import type { NextConfig } from "next";

/**
 * Flatpay prototype — Next.js config.
 *
 * The portal at `prototypes.flatpay.dev` proxies `/p/<slug>/preview/*` to
 * this prototype's Vercel deployment. For Next's internal links and
 * static-asset URLs to resolve correctly when accessed via the portal
 * domain, the prototype declares the same `basePath` it's mounted under.
 * Reading the slug from `flatpay.json` keeps the two values in lockstep —
 * change the slug there and the config follows.
 *
 * Direct visits to the bare Vercel URL (e.g. `flatpay-proto-starter.vercel.app/`)
 * will 404 because the app lives at `/p/<slug>/preview`. The portal-proxied
 * URL is the canonical one.
 *
 * `@flatpay-dk/ui` ships pre-built JS + `.d.ts` from GitHub Packages, so
 * Next picks it up as a regular ESM dependency. No `transpilePackages`
 * entry needed.
 */
const manifest = JSON.parse(
  readFileSync(new URL("./flatpay.json", import.meta.url), "utf8"),
) as { slug: string };

const config: NextConfig = {
  basePath: `/p/${manifest.slug}/preview`,
};

export default config;
