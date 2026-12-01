import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { Photo } from "@/components/gallery/Photo";
import { linePanel } from "@/config/lines";
import { pillarPhotos } from "@/config/pillarPhotos";
import { pillars, type RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type PillarGridProps = { text: Record<RouteLine, string[]> };

/** One full-width colour panel per pillar; on tall screens they stack as you scroll. */
export function PillarGrid({ text }: PillarGridProps) {
  return (
    <ul className="stack grid gap-4">
      {pillars.map((p, i) => (
        <li key={p.href} style={{ "--i": i } as CSSProperties}>
          <Link
            href={p.href}
            className={cn(
              "group relative grid overflow-hidden lg:min-h-[32rem] lg:grid-cols-[1.1fr_1fr]",
              linePanel[p.line],
            )}
          >
            <div className="flex flex-col p-7 md:p-12">
              <span className="text-lead font-semibold">{p.name}</span>
              <h3 className="mt-4 text-h2">{text[p.line][0]}</h3>
              <p className="mt-4 mb-6 max-w-xl text-lead">{text[p.line][1]}</p>
              <ArrowRight
                size={44}
                strokeWidth={1.75}
                aria-hidden
                className="mt-8 shrink-0 transition group-hover:translate-x-3 lg:mt-auto"
              />
            </div>
            <div className="slant-side min-h-64">
              <Photo
                item={{ ...pillarPhotos[p.line], alt: "" }}
                sizes="(min-width: 1024px) 640px, 100vw"
                ratio="aspect-[3/2] lg:aspect-auto lg:h-full"
                className="rounded-none"
              />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
