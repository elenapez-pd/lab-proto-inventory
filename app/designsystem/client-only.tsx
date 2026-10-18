"use client";

import dynamic from "next/dynamic";

/*
 * @flatpay-dk/designsystem reads localStorage while rendering some
 * components (table cells), so the showcase is rendered in the browser only.
 */
export const Showcase = dynamic(() => import("./showcase"), { ssr: false });
