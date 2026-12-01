"use client";

import { ArrowRight } from "lucide-react";
import {
  Children,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { Container } from "@/components/layout/Container";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";
import { lineVars } from "@/lib/lineVars";

export type ChaptersProps = {
  names: readonly string[];
  line: RouteLine;
  /** One child per chapter. */
  children: ReactNode;
};

const slug = (name: string) =>
  `chapter-${name.toLowerCase().replace(/[^a-z]+/g, "-")}`;

/** Shows one chapter of a long page at a time. Every chapter stays in the HTML. */
export function Chapters({ names, line, children }: ChaptersProps) {
  const [active, setActive] = useState(0);
  const [moved, setMoved] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLOListElement>(null);
  const panels = Children.toArray(children);

  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      const panel = target?.closest<HTMLElement>("[data-chapter]");
      if (!target || !panel) return;
      setActive(Number(panel.dataset.chapter));
      setMoved(true);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          (target === panel ? root.current : target)?.scrollIntoView();
        }),
      );
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  useEffect(() => {
    const tab = bar.current?.children[active] as HTMLElement | undefined;
    if (!bar.current || !tab) return;
    bar.current.scrollTo({
      left: tab.offsetLeft - (bar.current.clientWidth - tab.offsetWidth) / 2,
    });
  }, [active]);

  // Links to the current hash fire no hashchange event.
  function again(event: MouseEvent<HTMLAnchorElement>) {
    if (event.currentTarget.hash === window.location.hash)
      window.dispatchEvent(new HashChangeEvent("hashchange"));
  }

  return (
    <div ref={root} style={lineVars(line)} className="scroll-mt-18">
      <noscript>
        <style>{"[data-chapter]{display:block!important}"}</style>
      </noscript>
      <nav
        aria-label="Chapters"
        className="sticky top-18 z-30 border-b border-line bg-canvas"
      >
        <ol
          ref={bar}
          className="relative mx-auto flex max-w-7xl [scrollbar-width:none] gap-2 overflow-x-auto px-4 py-3 md:px-6"
        >
          {names.map((name, i) => (
            <li key={name} className="shrink-0">
              <a
                href={`#${slug(name)}`}
                onClick={again}
                aria-current={i === active ? "true" : undefined}
                className="flex min-h-11 items-center rounded-full px-5 font-display font-semibold whitespace-nowrap text-ink not-aria-[current=true]:hover:bg-mist aria-[current=true]:bg-(--fill) aria-[current=true]:text-(--onfill)"
              >
                {name}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      {panels.map((panel, i) => {
        const name = names[i] ?? "";
        const next = names[i + 1];
        return (
          <div
            key={name}
            id={slug(name)}
            data-chapter={i}
            className={cn(
              "py-8 md:py-12",
              i !== active && "hidden",
              moved && i === active && "chapter-shown",
            )}
          >
            <Container className="grid gap-5 md:gap-6">
              {panel}
              {next ? (
                <a
                  href={`#${slug(next)}`}
                  onClick={again}
                  className="lift group flex min-h-16 items-center justify-between gap-4 rounded-panel border border-line bg-surface px-6 py-4 font-display text-h3 font-bold text-ink shadow-card md:px-10"
                >
                  {next}
                  <ArrowRight
                    size={24}
                    strokeWidth={1.75}
                    aria-hidden
                    className="shrink-0 transition group-hover:translate-x-1"
                  />
                </a>
              ) : null}
            </Container>
          </div>
        );
      })}
    </div>
  );
}
