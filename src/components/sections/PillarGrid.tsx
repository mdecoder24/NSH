import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Tilt } from "@/components/ui/Tilt";
import { lineBg } from "@/config/lines";
import { pillars, type RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type PillarGridProps = { text: Record<RouteLine, string[]> };

export function PillarGrid({ text }: PillarGridProps) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:gap-8">
      {pillars.map((p) => (
        <li key={p.href}>
          <Reveal className="h-full">
            <Tilt
              className={cn(
                "lift-card h-full rounded-card bg-surface",
                `glow-${p.line}`,
              )}
            >
              <Link
                href={p.href}
                className="group grid h-full gap-x-6 p-6 sm:grid-cols-[9.5rem_1fr] sm:items-center xl:grid-cols-[12rem_1fr]"
              >
                <span className="tilt-pop mx-auto mb-4 block w-40 sm:mb-0 sm:w-full">
                  <Image
                    src={`/images/illustrations/${p.line}.webp`}
                    alt=""
                    width={620}
                    height={620}
                    sizes="200px"
                    className="hop w-full object-contain"
                  />
                </span>
                <div>
                  <span className="flex items-center gap-3 font-medium text-muted">
                    <span
                      aria-hidden
                      className={cn("h-2 w-8 rounded-full", lineBg[p.line])}
                    />
                    {p.name}
                  </span>
                  <h2 className="mt-2 text-h3 transition group-hover:text-primary">
                    {text[p.line][0]}
                  </h2>
                  <p className="mt-2">{text[p.line][1]}</p>
                  <ArrowRight
                    size={28}
                    strokeWidth={1.75}
                    aria-hidden
                    className="mt-4 text-primary transition group-hover:translate-x-2"
                  />
                </div>
              </Link>
            </Tilt>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
