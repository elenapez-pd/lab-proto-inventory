"use client";

import dynamic from "next/dynamic";

/*
 * @flatpay-dk/designsystem reads localStorage while rendering some
 * components, so the prototype is rendered in the browser only.
 */
export const Prototype = dynamic(() => import("./prototype"), { ssr: false });
