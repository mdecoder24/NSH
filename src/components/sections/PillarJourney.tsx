import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Doodle, type DoodleKind } from "@/components/hand/Doodle";
import { PencilRoute } from "@/components/hand/PencilRoute";
import { Print } from "@/components/hand/Print";
import { Scrub } from "@/components/hand/Scrub";
import { lineText } from "@/config/lines";
import { pillarPhotos } from "@/config/pillarPhotos";
import { pillars, type RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type PillarJourneyProps = {
  text: Record<RouteLine, { title: string; body: string }>;
};

const doodles: Record<RouteLine, DoodleKind> = {
  school: "book",
  mentorship: "talk",
  circle: "ring",
  economy: "growth",
};

/** School to earning: a pencil draws the road through the four pillars. */
export function PillarJourney({ text }: PillarJourneyProps) {
  return (
    <PencilRoute line="school">
      <ol className="space-y-20 lg:space-y-60">
        {pillars.map((p, i) => {
          const flip = i % 2 === 1;
          return (
            <li
              key={p.href}
              className="relative grid gap-x-12 gap-y-9 pl-12 lg:grid-cols-[1fr_5rem_1fr] lg:items-center lg:pl-0"
            >
              <span
                aria-hidden
                data-anchor
                className={cn(
                  "anchor absolute top-1 left-0 lg:hidden",
                  lineText[p.line],
                )}
              />
              <div
                className={cn(
                  "relative lg:row-start-1",
                  flip ? "lg:col-start-3" : "lg:col-start-1",
                )}
              >
                <p
                  className={cn(
                    "font-hand text-h3",
                    p.line === "mentorship" ? "text-ink" : lineText[p.line],
                  )}
                >
                  {p.name}
                </p>
                <h3 className="mt-2 text-h2">{text[p.line].title}</h3>
                <p className="mt-4 text-lead">{text[p.line].body}</p>
                <Link
                  href={p.href}
                  className="group mt-6 inline-flex min-h-11 items-center gap-3 font-display font-bold text-ink"
                >
                  <span className="hl-hover">{p.name}</span>
                  <ArrowRight
                    size={22}
                    strokeWidth={2}
                    aria-hidden
                    className="transition group-hover:translate-x-2"
                  />
                </Link>
              </div>
              <div className="hidden h-full flex-col items-center justify-between lg:col-start-2 lg:row-start-1 lg:flex">
                <span
                  aria-hidden
                  data-anchor
                  className={cn("anchor", lineText[p.line])}
                />
                <span
                  aria-hidden
                  data-anchor
                  data-swing={
                    i < pillars.length - 1 ? (flip ? -0.27 : 0.27) : 0
                  }
                  className="size-1"
                />
              </div>
              <Scrub
                className={cn(
                  "relative lg:row-start-1",
                  flip ? "lg:col-start-1" : "lg:col-start-3",
                )}
              >
                <Print
                  item={{ ...pillarPhotos[p.line], alt: "" }}
                  sizes="(min-width: 1024px) 520px, 90vw"
                  tilt={flip ? -2.2 : 1.8}
                  tape={flip ? "corners" : "top"}
                />
                <Doodle
                  kind={doodles[p.line]}
                  className={cn(
                    "absolute -bottom-10 w-28 bg-canvas p-3 shadow-card lg:w-36",
                    flip
                      ? "-left-3 -rotate-3 lg:-left-8"
                      : "-right-1 rotate-3 lg:-right-8",
                    lineText[p.line],
                  )}
                />
              </Scrub>
            </li>
          );
        })}
      </ol>
    </PencilRoute>
  );
}
