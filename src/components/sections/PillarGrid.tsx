import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/gallery/Photo";
import { lineBg } from "@/config/lines";
import { pillarPhotos } from "@/config/pillarPhotos";
import { pillars, type RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type PillarGridProps = { text: Record<RouteLine, string> };

/** The four pillars side by side: photo, name, one line. */
export function PillarGrid({ text }: PillarGridProps) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {pillars.map((p) => (
        <li key={p.href}>
          <Link
            href={p.href}
            className="lift group flex h-full flex-col overflow-hidden rounded-panel border border-line bg-surface"
          >
            <Photo
              item={{ ...pillarPhotos[p.line], alt: "" }}
              sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
              ratio="aspect-[3/2]"
              className="rounded-none"
            />
            <span aria-hidden className={cn("h-1.5 w-full", lineBg[p.line])} />
            <span className="flex flex-1 flex-col p-6">
              <span className="font-display text-h3 font-bold text-ink">
                {p.name}
              </span>
              <span className="mt-2">{text[p.line]}</span>
              <ArrowRight
                size={24}
                strokeWidth={1.75}
                aria-hidden
                className="mt-auto box-content pt-5 text-primary transition group-hover:translate-x-1"
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
