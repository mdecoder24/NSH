import { Briefcase, Lightbulb, TrendingUp, Wallet, Wrench } from "lucide-react";
import type { CSSProperties } from "react";
import { linePanel } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

// Labels from the blueprint's design guideline: Skills → Opportunities → Projects → Earnings → Growth.
const stops: { name: string; icon: typeof Wrench; line: RouteLine }[] = [
  { name: "Skills", icon: Wrench, line: "economy" },
  { name: "Opportunities", icon: Lightbulb, line: "school" },
  { name: "Projects", icon: Briefcase, line: "school" },
  { name: "Earnings", icon: Wallet, line: "circle" },
  { name: "Growth", icon: TrendingUp, line: "mentorship" },
];

/** From skills to growth as five rising bars. */
export function JourneyArrow() {
  return (
    <ol className="grid gap-2 sm:h-88 sm:grid-cols-5 sm:items-end">
      {stops.map(({ name, icon: Icon, line }, i) => (
        <li
          key={name}
          style={
            {
              "--h": `${9 + i * 3.25}rem`,
              "--w": `${52 + i * 12}%`,
            } as CSSProperties
          }
          className={cn(
            "bar flex w-(--w) flex-col justify-end gap-2 p-5 pt-9 sm:h-(--h) sm:w-full",
            linePanel[line],
          )}
        >
          <Icon size={32} strokeWidth={1.5} aria-hidden />
          <span className="font-display text-h4 font-extrabold lg:text-h3">
            {name}
          </span>
        </li>
      ))}
    </ol>
  );
}
