import type { NextConfig } from "next";

/**
 * Flatpay prototype starter — Next.js config.
 *
 * `@flatpay-lab/ui` ships TypeScript source directly from public npm
 * (no build step yet). Next needs `transpilePackages` to
 * compile it on the way in. Once the package gains a proper build step
 * that publishes JS + `.d.ts`, this entry can be removed.
 */
const config: NextConfig = {
  transpilePackages: ["@flatpay-lab/ui"],
};

export default config;
