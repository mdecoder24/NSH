import { Briefcase, Lightbulb, TrendingUp, Wallet, Wrench } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Station } from "@/components/ui/Station";
import { cn } from "@/lib/cn";

// Labels from the blueprint's design guideline: Skills → Opportunities → Projects → Earnings → Growth.
const stops = [
  { name: "Skills", icon: Wrench, offset: "lg:pt-64" },
  { name: "Opportunities", icon: Lightbulb, offset: "lg:pt-48" },
  { name: "Projects", icon: Briefcase, offset: "lg:pt-32" },
  { name: "Earnings", icon: Wallet, offset: "lg:pt-16" },
  { name: "Growth", icon: TrendingUp, offset: "lg:pt-0" },
];

/** Climbing route on desktop, vertical line on mobile. */
export function JourneyArrow() {
  return (
    <Reveal>
      <div className="relative">
        <svg
          viewBox="0 0 1000 320"
          preserveAspectRatio="none"
          aria-hidden
          className="route-draw absolute inset-x-0 top-0 hidden h-80 w-full text-growth lg:block"
        >
          <path
            d="M10 270 H130 L194 206 H330 L394 142 H530 L594 78 H730 L794 14 H812"
            fill="none"
            stroke="currentColor"
            strokeWidth={9}
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <ol className="lg:grid lg:grid-cols-5">
          {stops.map(({ name, icon: Icon, offset }, i) => {
            const last = i === stops.length - 1;
            return (
              <li
                key={name}
                className={cn(
                  "relative pb-9 pl-12 last:pb-0 lg:pb-0 lg:pl-0",
                  offset,
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-3 left-[0.6875rem] h-full w-1.5 bg-growth lg:hidden",
                    last && "hidden",
                  )}
                />
                <div className="lg:relative lg:pl-1">
                  <Station
                    line="circle"
                    filled={last}
                    className="absolute top-0.5 left-0 size-7 border-[6px] lg:relative lg:top-0"
                  />
                  <p className="flex items-center gap-3 font-display text-h3 font-bold text-ink lg:mt-5">
                    <Icon size={24} strokeWidth={1.75} aria-hidden />
                    {name}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Reveal>
  );
}
