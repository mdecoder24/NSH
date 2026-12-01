"use client";

import { useEffect, useRef, useState } from "react";
import { lineBg } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type RailItem = { id: string; label: string };
export type SectionRailProps = { items: RailItem[]; line: RouteLine };

/** Section links with the current one marked. Works as plain links without JS. */
export function SectionRail({ items, line }: SectionRailProps) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        let current = 0;
        items.forEach(({ id }, i) => {
          const top = document.getElementById(id)?.getBoundingClientRect().top;
          if (top !== undefined && top < window.innerHeight * 0.4) current = i;
        });
        setActive(current);
      });
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", read);
    };
  }, [items]);

  useEffect(() => {
    const box = list.current;
    const tab = box?.children[active] as HTMLElement | undefined;
    if (!box || !tab) return;
    box.scrollTo({
      left: tab.offsetLeft - (box.clientWidth - tab.offsetWidth) / 2,
    });
  }, [active]);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-18 z-30 border-b border-line bg-canvas"
    >
      <ol
        ref={list}
        className="relative mx-auto flex max-w-7xl [scrollbar-width:none] gap-1 overflow-x-auto px-2 md:px-4"
      >
        {items.map((item, i) => (
          <li key={item.id} className="shrink-0">
            <a
              href={`#${item.id}`}
              aria-current={i === active ? "location" : undefined}
              className={cn(
                "relative flex min-h-13 items-center px-3 text-small font-semibold whitespace-nowrap transition-colors",
                i === active ? "text-ink" : "text-muted hover:text-ink",
              )}
            >
              {item.label}
              <span
                aria-hidden
                className={cn(
                  "absolute inset-x-3 bottom-0 h-1 origin-left transition-transform duration-300",
                  lineBg[line],
                  i === active ? "scale-x-100" : "scale-x-0",
                )}
              />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
