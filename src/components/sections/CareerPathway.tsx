import { ArrowRight, Building2, GraduationCap, Handshake } from "lucide-react";
import { lineTint } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

// Blueprint guideline: show the connection between students, mentors and industry professionals.
const stops = [
  { name: "Students", icon: GraduationCap, line: "school" as RouteLine },
  { name: "Mentors", icon: Handshake, line: "mentorship" as RouteLine },
  {
    name: "Industry professionals",
    icon: Building2,
    line: "circle" as RouteLine,
  },
];

export function CareerPathway() {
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
