"use client";

import { useEffect, useState } from "react";
import { Paragraph } from "@flatpay-dk/designsystem";

type TocGroup = {
  label: string;
  items: ReadonlyArray<{ id: string; title: string }>;
};

/*
 * Sticky table of contents. It sticks inside the page body (which is the
 * scroll container, not the window), scrolls on its own when it is taller
 * than the viewport, and highlights the section currently in view.
 */
export function Toc({ groups }: { groups: ReadonlyArray<TocGroup> }) {
  const ids = groups.flatMap((g) => g.items.map((i) => i.id));
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const latest = ids.filter((id) => visible.has(id)).at(-1);
        if (latest) setActive(latest);
      },
      { rootMargin: "0px 0px -65% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the active link visible inside the TOC's own scroll area. Scroll the
  // aside directly: scrollIntoView would also scroll the page and cancel the
  // smooth scroll that a click just started.
  useEffect(() => {
    const link = document.querySelector<HTMLElement>(`[data-toc-id="${active}"]`);
    const aside = link?.closest("aside");
    if (!link || !aside) return;
    const top = link.offsetTop - aside.offsetTop;
    if (top < aside.scrollTop) aside.scrollTop = top - 8;
    else if (top + link.offsetHeight > aside.scrollTop + aside.clientHeight)
      aside.scrollTop = top + link.offsetHeight - aside.clientHeight + 8;
  }, [active]);

  return (
    <aside
      aria-label="Table of contents"
      className="sticky top-0 hidden max-h-[calc(100vh-8rem)] w-52 shrink-0 self-start overflow-y-auto pr-2 xl:block"
    >
      <nav className="flex flex-col gap-6">
        {groups.map((group) => (
          <div key={group.label} className="flex flex-col gap-1">
            <Paragraph label={group.label} size="xs" weight="semibold" color="black" />
            <ul className="m-0 flex list-none flex-col border-l border-grey-250 p-0">
              {group.items.map((item) => {
                const isActive = item.id === active;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      data-toc-id={item.id}
                      aria-current={isActive ? "location" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        document
                          .getElementById(item.id)
                          ?.scrollIntoView({ behavior: "smooth", block: "start" });
                        history.replaceState(null, "", `#${item.id}`);
                        setActive(item.id);
                      }}
                      className={`-ml-px block border-l py-1 pl-3 text-sm ${
                        isActive
                          ? "border-black font-semibold text-black"
                          : "border-transparent hover:text-black"
                      }`}
                    >
                      {item.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
