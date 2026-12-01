"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "motion/react";
import { useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Caption } from "@/components/gallery/Caption";
import { Photo } from "@/components/gallery/Photo";
import type { GalleryItem } from "@/components/gallery/types";

export type ActivityCarouselProps = { items: GalleryItem[]; label: string };

/** User-driven only: it never auto-plays, so no pause control is needed. */
export function ActivityCarousel({ items, label }: ActivityCarouselProps) {
  const [viewport, api] = useEmblaCarousel({ align: "center", loop: true });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!api || reduced) return;
    const pose = () => {
      const frame = api.rootNode().getBoundingClientRect();
      const middle = frame.left + frame.width / 2;
      for (const slide of api.slideNodes()) {
        const face = slide.firstElementChild as HTMLElement | null;
        const box = slide.getBoundingClientRect();
        const raw = (box.left + box.width / 2 - middle) / box.width;
        const d = Math.max(-1.5, Math.min(1.5, raw));
        if (face)
          face.style.transform = `translateX(${d * -20}%) translateZ(${Math.abs(d) * -170}px) rotateY(${d * -34}deg)`;
        slide.style.zIndex = String(10 - Math.round(Math.abs(raw) * 4));
      }
    };
    pose();
    api.on("scroll", pose).on("reInit", pose);
    return () => {
      api.off("scroll", pose).off("reInit", pose);
    };
  }, [api, reduced]);

  const control =
    "btn-round rounded-full bg-canvas text-ink hover:bg-primary hover:text-canvas inline-flex size-12 items-center justify-center";
  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div ref={viewport} className="overflow-hidden pt-6 pb-16">
        <div className="flex touch-pan-y">
          {items.map((item, i) => (
            <div
              key={item.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${items.length}`}
              className="coverflow relative min-w-0 shrink-0 basis-[82%] px-2 sm:basis-[60%] lg:basis-[46%]"
            >
              <div>
                <Photo
                  item={item}
                  sizes="(min-width: 1024px) 520px, (min-width: 640px) 60vw, 86vw"
                  ratio="aspect-[3/2]"
                />
                <Caption item={item} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-center gap-3">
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
