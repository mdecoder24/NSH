import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Station } from "@/components/ui/Station";
import { lineBg, lineText } from "@/config/lines";
import { pillars, type RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type EcosystemGraphicProps = { summaries: Record<RouteLine, string> };

const routes: Record<RouteLine, string> = {
  school: "M0 90 H300 L420 210 H520",
  circle: "M1040 90 H740 L620 210 H520",
  mentorship: "M0 390 H300 L420 270 H520",
  economy: "M1040 390 H740 L620 270 H520",
};

const order: RouteLine[] = ["school", "mentorship", "circle", "economy"];

/** Four routes, one interchange. The links are real HTML, so it works without JS or sight of the drawing. */
export function EcosystemGraphic({ summaries }: EcosystemGraphicProps) {
  return (
    <Reveal>
      <div className="eco relative lg:mb-16 lg:h-[30rem]">
        <svg
          viewBox="0 0 1040 480"
          preserveAspectRatio="none"
          aria-hidden
          className="route-draw absolute inset-0 hidden size-full lg:block"
        >
          {order.map((line) => (
            <path
              key={line}
              data-route={line}
              d={routes[line]}
              className={cn(lineText[line])}
              fill="none"
              stroke="currentColor"
              strokeWidth={9}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        <p className="mx-auto mb-8 w-fit rounded-full border-[6px] border-ink bg-canvas px-7 py-4 font-display text-h3 font-extrabold text-ink shadow-lift lg:absolute lg:top-1/2 lg:left-1/2 lg:mb-0 lg:-translate-x-1/2 lg:-translate-y-1/2">
          NovaSkillHub
        </p>
        <ul className="grid gap-0 lg:absolute lg:inset-0 lg:grid-flow-col lg:grid-cols-[27%_27%] lg:grid-rows-[62.5%_37.5%] lg:justify-between">
          {order.map((line, i) => {
            const pillar = pillars.find((p) => p.line === line);
            if (!pillar) return null;
            return (
              <li
                key={line}
                className={cn(
                  "relative pb-8 pl-11 lg:pb-0 lg:pl-0",
                  i % 2 === 0 ? "lg:pt-28" : "lg:pt-[7.25rem]",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-2 bottom-0 left-[0.6875rem] w-1.5 lg:hidden",
                    lineBg[line],
                    i === order.length - 1 && "hidden",
                  )}
                />
                <Station
                  line={line}
                  className="absolute top-0.5 left-0 size-7 border-[6px] lg:hidden"
                />
                <Link
                  href={pillar.href}
                  data-line={line}
                  className="group block"
                >
                  <span className="flex items-start gap-2 font-display text-h3 font-bold text-ink group-hover:text-primary">
                    {pillar.name}
                    <ArrowUpRight
                      size={24}
                      strokeWidth={1.75}
                      aria-hidden
                      className="mt-0.5 shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                  <span className="mt-1 block">{summaries[line]}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </Reveal>
  );
}
