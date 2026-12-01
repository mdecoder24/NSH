import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { linePanel } from "@/config/lines";
import { pillarPhotos } from "@/config/pillarPhotos";
import { pillars, type RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type RisingPillarsProps = { priority?: boolean; className?: string };

const heights = [
  "h-72 lg:h-44",
  "h-80 lg:h-58",
  "h-96 lg:h-104",
  "h-112 lg:h-168",
];
const shade: Record<RouteLine, string> = {
  school: "from-fill-school",
  mentorship: "from-fill-mentorship",
  circle: "from-fill-circle",
  economy: "from-fill-economy",
};

/** The four pillars as photographs that climb like the bar in the logo. */
export function RisingPillars({ priority, className }: RisingPillarsProps) {
  return (
    <ul
      className={cn("grid grid-cols-4 items-end gap-1.5 sm:gap-3", className)}
    >
      {pillars.map((p, i) => (
        <li key={p.href}>
          <Link
            href={p.href}
            style={{ "--i": i } as CSSProperties}
            className={cn(
              "slant column-in group relative block overflow-hidden [--drop:2rem] lg:[--drop:4rem]",
              linePanel[p.line],
              heights[i],
            )}
          >
            <Image
              src={pillarPhotos[p.line].src}
              alt=""
              fill
              priority={priority && i > 1}
              sizes="(min-width: 1024px) 480px, 150vw"
              className="object-cover object-[50%_80%] transition duration-500 group-hover:scale-105"
            />
            <span
              aria-hidden
              className={cn(
                "absolute inset-0 bg-linear-to-t",
                i === 0
                  ? "from-65% to-100% lg:from-30% lg:to-80%"
                  : i === 1
                    ? "from-75% to-100% lg:from-38% lg:to-80%"
                    : "from-35% to-80% lg:from-10% lg:to-50%",
                shade[p.line],
              )}
            />
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-center pb-4 font-display text-small font-extrabold max-lg:h-full lg:justify-start lg:p-5 lg:text-h4">
              <span className="max-lg:mt-auto max-lg:rotate-180 max-lg:[writing-mode:vertical-rl]">
                {p.name}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
