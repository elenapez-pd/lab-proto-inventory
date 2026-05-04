import type { Metadata } from "next";
import { founders, interTight, martianMono } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flatpay prototype",
  description: "An experiment built with the Flatpay design system.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${interTight.variable} ${founders.variable} ${martianMono.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
