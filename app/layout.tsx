import type { Metadata } from "next";
import { founders, interTight, martianMono } from "./fonts";
import manifest from "../flatpay.json";
import "./globals.css";

// Title derives from flatpay.json.name. Default "Untitled prototype" renders
// as "Flatpay Prototype"; any other name renders as "{name} - Flatpay".
const prototypeTitle =
  manifest.name === "Untitled prototype"
    ? "Flatpay Prototype"
    : `${manifest.name} - Flatpay`;

export const metadata: Metadata = {
  title: prototypeTitle,
  description: manifest.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${interTight.variable} ${founders.variable} ${martianMono.variable}`}
    >
      <head>
        {/* Material Symbols Outlined — Google's icon font. Loaded via
         * the CDN rather than next/font/google because Next rejects
         * this family as "Unknown font" (it's a multi-axis variable
         * font with FILL/wght/GRAD/opsz axes that next/font/google's
         * registry doesn't model). `display=block` keeps glyph names
         * from flashing while the font loads.
         *
         * Wired by default so AI-generated UIs that reach for
         * `<span className="material-symbols-outlined">name</span>`
         * (the most common icon pattern) just work without an extra
         * import per file. The `.material-symbols-outlined` CSS rule
         * is in globals.css. */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
