"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { lineBg, lineBorder } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type RailItem = { id: string; label: string };
export type SectionRailProps = { items: RailItem[]; line: RouteLine };

/** The page as a route: one stop per section, the current stop filled. Works as plain links without JS. */
export function SectionRail({ items, line }: SectionRailProps) {
  const [active, setActive] = useState(0);
  const menu = useRef<HTMLDetailsElement>(null);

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

  const links = (
    <ol>
      {items.map((item, i) => (
        <li key={item.id} className="relative pb-1">
          {i < items.length - 1 ? (
            <span
              aria-hidden
              className={cn(
                "absolute top-5 left-[0.4375rem] h-full w-0.5 transition-colors duration-300",
                i < active ? lineBg[line] : "bg-line",
              )}
            />
          ) : null}
          <a
            href={`#${item.id}`}
            aria-current={i === active ? "location" : undefined}
            onClick={() => menu.current?.removeAttribute("open")}
            className={cn(
              "flex min-h-11 items-start gap-3.5 py-2.5 text-small transition-colors xl:min-h-0 xl:py-2",
              i === active
                ? "font-semibold text-ink"
                : "text-muted hover:text-ink",
            )}
          >
            <span
              aria-hidden
              className={cn(
                "relative mt-0.5 size-4 shrink-0 rounded-full border-[3px] transition duration-300",
                i <= active ? lineBorder[line] : "border-line",
                i === active ? cn(lineBg[line], "scale-110") : "bg-canvas",
              )}
            />
            {item.label}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <nav
      aria-label="On this page"
      className="sticky top-18 z-30 xl:top-28 xl:z-0 xl:self-start"
    >
      <details
        ref={menu}
        className="group relative -mx-4 border-b border-line bg-canvas px-4 md:-mx-6 md:px-6 xl:hidden"
      >
        <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 font-semibold text-ink [&::-webkit-details-marker]:hidden">
          <span
            aria-hidden
            className={cn("size-3 shrink-0 rounded-full", lineBg[line])}
          />
          <span className="min-w-0 flex-1 truncate">
            {items[active]?.label}
          </span>
          <span className="text-small text-muted tabular-nums">
            {active + 1} / {items.length}
          </span>
          <ChevronDown
            size={20}
            strokeWidth={1.75}
            aria-hidden
            className="transition group-open:rotate-180"
          />
        </summary>
        <div className="absolute inset-x-0 top-full max-h-[70dvh] overflow-y-auto bg-canvas px-4 pt-2 pb-4 shadow-lift md:px-6">
          {links}
        </div>
      </details>
      <div className="hidden max-h-[calc(100dvh-9rem)] overflow-y-auto py-1 pl-0.5 xl:block">
        {links}
      </div>
    </nav>
  );
}
