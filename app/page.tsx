import { readFileSync } from "node:fs";
import path from "node:path";
import { Showcase } from "./designsystem/client-only";

/**
 * The homepage: getting-started steps, the installed packages and the full
 * component showcase. Replace it with whatever you're prototyping once you
 * start prompting Claude Code.
 *
 * Versions and component counts are read at server-render time from the
 * installed package files.
 */

const PACKAGES = ["@flatpay-dk/designsystem", "@flatpay-miscellaneous/proto-portal-kit"];

function readPackageFile(pkgName: string, file: string): string {
  return readFileSync(path.join(process.cwd(), "node_modules", pkgName, file), "utf-8");
}

function getInstalledVersion(pkgName: string): string {
  try {
    return JSON.parse(readPackageFile(pkgName, "package.json")).version;
  } catch {
    return "unknown";
  }
}

// Count the PascalCase value exports in a package's types entry: React
// components and their compound parts. Hooks, helpers (lowercase), ALL_CAPS
// constants and `type` exports are skipped.
function countComponents(pkgName: string): number {
  try {
    const dts = readPackageFile(pkgName, "dist/index.d.ts");
    const exported = [...dts.matchAll(/export \{([^}]*)\};?/g)].at(-1)?.[1] ?? "";
    return exported
      .split(",")
      .map((entry) => entry.trim())
      .filter((entry) => entry && !entry.startsWith("type "))
      .map((entry) => entry.split(" as ").pop() as string)
      .filter((name) => /^[A-Z][A-Za-z0-9]*$/.test(name) && /[a-z]/.test(name)).length;
  } catch {
    return 0;
  }
}

export default function Home() {
  const packages = PACKAGES.map((name) => ({
    name,
    version: getInstalledVersion(name),
    components: countComponents(name),
  }));

  return <Showcase packages={packages} />;
}
