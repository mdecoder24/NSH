"use client";

import useEmblaCarousel from "embla-carousel-react";
import type { CSSProperties } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Caption } from "@/components/gallery/Caption";
import { Photo } from "@/components/gallery/Photo";
import type { GalleryItem } from "@/components/gallery/types";

export type ActivityCarouselProps = { items: GalleryItem[]; label: string };

/** User-driven only: it never auto-plays, so no pause control is needed. */
export function ActivityCarousel({ items, label }: ActivityCarouselProps) {
  const [viewport, api] = useEmblaCarousel({ align: "center", loop: true });

  const control =
    "rounded-control border border-line bg-canvas transition text-ink hover:bg-primary hover:text-canvas inline-flex size-12 items-center justify-center";
  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div ref={viewport} className="overflow-hidden pb-8">
        <div className="flex touch-pan-y">
          {items.map((item, i) => (
            <div
              key={item.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${items.length}`}
              className="shrink-0 px-1.5"
            >
              <div
                style={{ "--ratio": item.width / item.height } as CSSProperties}
                className="[&>.photo]:aspect-(--ratio) [&>.photo]:max-w-[88vw]"
              >
                <Photo
                  item={item}
                  sizes="(min-width: 1024px) 520px, (min-width: 640px) 60vw, 86vw"
                  ratio="h-64 sm:h-80 lg:h-112"
                />
                <Caption item={item} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl gap-2 px-4 md:px-6">
        <button
          type="button"
          aria-label="Previous photo"
          className={control}
          onClick={() => api?.scrollPrev()}
        >
          <ArrowLeft size={24} strokeWidth={1.75} aria-hidden />
        </button>
        <button
          type="button"
          aria-label="Next photo"
          className={control}
          onClick={() => api?.scrollNext()}
        >
          <ArrowRight size={24} strokeWidth={1.75} aria-hidden />
        </button>
      </div>
    </div>
  );
}
