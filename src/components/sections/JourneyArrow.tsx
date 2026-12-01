import {
  ArrowRight,
  Briefcase,
  Lightbulb,
  TrendingUp,
  Wallet,
  Wrench,
} from "lucide-react";
import { lineTint } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

// Labels from the blueprint's design guideline: Skills → Opportunities → Projects → Earnings → Growth.
const stops = [
  { name: "Skills", icon: Wrench, line: "economy" as RouteLine },
  { name: "Opportunities", icon: Lightbulb, line: "school" as RouteLine },
  { name: "Projects", icon: Briefcase, line: "school" as RouteLine },
  { name: "Earnings", icon: Wallet, line: "circle" as RouteLine },
  { name: "Growth", icon: TrendingUp, line: "mentorship" as RouteLine },
];

export function JourneyArrow() {
  return (
    <ol className="grid gap-3 sm:auto-cols-fr sm:grid-flow-col">
      {stops.map(({ name, icon: Icon, line }, i) => (
        <li
          key={name}
          className="relative flex items-center gap-4 rounded-card border border-line bg-surface p-4 sm:flex-col sm:items-start lg:p-6"
        >
          <span
            aria-hidden
            className={cn(
              "inline-flex size-12 shrink-0 items-center justify-center rounded-card",
              lineTint[line],
            )}
          >
            <Icon size={24} strokeWidth={1.75} />
          </span>
          <span className="font-display text-h4 font-bold break-words text-ink lg:text-h3">
            {name}
          </span>
          {i < stops.length - 1 ? (
            <ArrowRight
              size={20}
              strokeWidth={2}
              aria-hidden
              className="absolute right-5 text-muted max-sm:rotate-90 sm:top-7 lg:top-10"
            />
          ) : null}
        </li>
      ))}
    </ol>
  );
}
