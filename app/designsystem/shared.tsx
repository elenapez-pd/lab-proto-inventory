"use client";

import type { ReactNode } from "react";
import { Divider, Paragraph, SectionHeader } from "@flatpay-dk/designsystem";

export function Demo({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="flex scroll-mt-8 flex-col gap-8">
      <SectionHeader title={title} description={description} variant="h2" />
      <div className="flex flex-col gap-10">{children}</div>
      <Divider orientation="horizontal" />
    </section>
  );
}

export function Example({
  name,
  note,
  children,
}: {
  name: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-0.5">
        <Paragraph label={name} size="sm" weight="semibold" color="black" />
        {note ? <Paragraph label={note} size="xs" /> : null}
      </div>
      {children}
    </div>
  );
}

export const ROW = "flex flex-wrap items-center gap-3";
