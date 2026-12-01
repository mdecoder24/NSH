import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/gallery/Photo";
import { lineBg } from "@/config/lines";
import { photos } from "@/config/gallery";
import { pillars, type RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type PillarGridProps = { text: Record<RouteLine, string[]> };

const pictures = {
  school: photos.programming,
  mentorship: photos.interaction,
  circle: photos.auditorium,
  economy: photos.boardroom,
};

export function PillarGrid({ text }: PillarGridProps) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:gap-8">
      {pillars.map((p) => (
        <li key={p.href} className="rise">
          <Link
            href={p.href}
            className="group lift-card flex h-full flex-col overflow-hidden rounded-card bg-surface"
          >
            <Photo
              item={{ ...pictures[p.line], alt: "" }}
              sizes="(min-width: 768px) 600px, 100vw"
              ratio="aspect-[2/1]"
              className="rounded-none"
            />
            <span
              aria-hidden
              className={cn("block h-1.5 w-full", lineBg[p.line])}
            />
            <div className="flex flex-1 flex-col p-6 md:p-7">
              <span className="font-medium text-muted">{p.name}</span>
              <h2 className="mt-2 text-h3 transition group-hover:text-primary">
                {text[p.line][0]}
              </h2>
              <p className="mt-2">{text[p.line][1]}</p>
              <ArrowRight
                size={24}
                strokeWidth={1.75}
                aria-hidden
                className="mt-5 text-primary transition group-hover:translate-x-1"
              />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
