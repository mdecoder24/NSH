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
                className="group flex h-full flex-col p-6 md:p-8"
              >
                <span className="tilt-pop mx-auto mb-6 block w-4/5 max-w-90">
                  <Image
                    src={`/images/illustrations/${p.line}.webp`}
                    alt=""
                    width={620}
                    height={620}
                    sizes="(min-width: 768px) 360px, 80vw"
                    className="hop w-full object-contain"
                  />
                </span>
                <span className="flex items-center gap-3 font-medium text-muted">
                  <span
                    aria-hidden
                    className={cn("h-2 w-8 rounded-full", lineBg[p.line])}
                  />
                  {p.name}
                </span>
                <h2 className="mt-3 text-h2 transition group-hover:text-primary">
                  {text[p.line][0]}
                </h2>
                <p className="mt-4">{text[p.line][1]}</p>
                <ArrowRight
                  size={28}
                  strokeWidth={1.75}
                  aria-hidden
                  className="mt-auto box-content pt-6 text-primary transition group-hover:translate-x-2"
                />
              </Link>
            </Tilt>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
