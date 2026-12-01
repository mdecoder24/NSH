"use client";

import {
  ChevronDown,
  Cpu,
  FlaskConical,
  HeartPulse,
  Landmark,
  Languages,
  MessagesSquare,
  PiggyBank,
  Sprout,
} from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import type { CardContent } from "@/content/types";
import { FeatureList } from "@/components/sections/FeatureList";
import { cn } from "@/lib/cn";

export type SkillAreaTabsProps = { areas: CardContent[] };

const icons = [
  Cpu,
  FlaskConical,
  MessagesSquare,
  PiggyBank,
  Languages,
  Landmark,
  Sprout,
  HeartPulse,
];

/** Vertical tabs with arrow-key support on desktop; native disclosure accordion on mobile. */
export function SkillAreaTabs({ areas }: SkillAreaTabsProps) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent) {
    const last = areas.length - 1;
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <>
      <div className="hidden gap-8 lg:grid lg:grid-cols-[1fr_1.1fr]">
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label="Skill areas"
          onKeyDown={onKeyDown}
          className="grid gap-1.5"
        >
          {areas.map((area, i) => {
            const Icon = icons[i];
            const selected = i === active;
            return (
              <button
                key={area.title}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`area-tab-${i}`}
                aria-selected={selected}
                aria-controls={`area-panel-${i}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={cn(
                  "flex w-full items-center gap-4 rounded-card px-4 py-3.5 text-left font-display text-h4 font-bold transition duration-300",
                  selected
                    ? "translate-x-2 bg-surface text-primary shadow-lift"
                    : "text-muted hover:translate-x-1 hover:text-ink",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "h-7 w-1.5 rounded-full",
                    selected ? "bg-accent" : "bg-line",
                  )}
                />
                {Icon ? (
                  <Icon
                    size={24}
                    strokeWidth={1.75}
                    aria-hidden
                    className="shrink-0"
                  />
                ) : null}
                {area.title}
              </button>
            );
          })}
        </div>
        {areas.map((area, i) => (
          <div
            key={area.title}
            role="tabpanel"
            id={`area-panel-${i}`}
            aria-labelledby={`area-tab-${i}`}
            tabIndex={0}
            hidden={i !== active}
            className="enter-up self-start rounded-card p-8 shadow-card"
          >
            <FeatureList items={area.items} line="school" bare />
          </div>
        ))}
      </div>
      <div className="border-t border-line lg:hidden">
        {areas.map((area, i) => {
          const Icon = icons[i];
          return (
            <details
              key={area.title}
              open={i === 0}
              className="group border-b border-line"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center gap-4 py-3 font-display text-h4 font-bold text-ink [&::-webkit-details-marker]:hidden">
                {Icon ? (
                  <Icon
                    size={24}
                    strokeWidth={1.75}
                    aria-hidden
                    className="shrink-0 text-primary"
                  />
                ) : null}
                <span className="flex-1">{area.title}</span>
                <ChevronDown
                  size={24}
                  strokeWidth={1.75}
                  aria-hidden
                  className="transition group-open:rotate-180"
                />
              </summary>
              <div className="pb-6">
                <FeatureList items={area.items} line="school" bare />
              </div>
            </details>
          );
        })}
      </div>
    </>
  );
}
