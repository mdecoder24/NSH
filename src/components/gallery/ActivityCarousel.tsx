"use client";

import useEmblaCarousel from "embla-carousel-react";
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
      <div ref={viewport} className="overflow-hidden pb-6">
        <div className="flex touch-pan-y">
          {items.map((item, i) => (
            <div
              key={item.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${items.length}`}
              className="shrink-0 px-1.5"
            >
              <div>
                <Photo
                  item={item}
                  sizes="(min-width: 1024px) 520px, (min-width: 640px) 60vw, 86vw"
                  ratio={
                    item.height > item.width
                      ? "h-64 w-[60vw] max-w-64 sm:h-80"
                      : item.width / item.height >= 1.9
                        ? "h-64 w-[86vw] max-w-[520px] sm:h-80"
                        : "h-64 w-[86vw] max-w-[520px] sm:h-80"
                  }
                  objectPosition={
                    item.id === "auditorium-audience" ? "50% 58%" : "center"
                  }
                />
                <Caption item={item} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-center gap-2">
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
