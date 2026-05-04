import localFont from "next/font/local";

/**
 * Flatpay brand fonts. These three families are the entire type system:
 *
 *   founders     — display H1s + the ALL-CAPS hero metric. Bold (700).
 *                  Restricted to those two roles. Don't use for body.
 *   interTight   — every UI surface: H2/H3, body, labels, navigation.
 *   martianMono  — code, repo paths, model names, command snippets.
 *
 * The files live in this folder so the starter is self-contained when
 * cloned out as its own repo.
 */

export const founders = localFont({
  src: [
    {
      path: "./fonts/FoundersGroteskX-Condensed-Semibold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/FoundersGroteskX-Condensed-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-display",
  display: "swap",
  preload: true,
});

export const interTight = localFont({
  src: [
    {
      path: "./fonts/InterTight-VariableFont_wght.ttf",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "./fonts/InterTight-Italic-VariableFont_wght.ttf",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-sans",
  display: "swap",
  preload: true,
});

export const martianMono = localFont({
  src: [
    {
      path: "./fonts/MartianMono-VariableFont_wdth,wght.ttf",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});
