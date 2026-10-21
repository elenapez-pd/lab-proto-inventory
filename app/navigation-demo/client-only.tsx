"use client";

import dynamic from "next/dynamic";

/*
 * NavigationLayout reads the viewport to pick its rail / drawer mode, so it
 * is rendered in the browser only.
 */
export const NavigationDemo = dynamic(() => import("./demo"), { ssr: false });
