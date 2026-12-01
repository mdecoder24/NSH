"use client";

import { useState } from "react";
import { Caption } from "@/components/gallery/Caption";
import { Lightbox } from "@/components/gallery/Lightbox";
import { Photo } from "@/components/gallery/Photo";
import type { GalleryItem } from "@/components/gallery/types";
import { galleryCategories } from "@/config/gallery";
import { cn } from "@/lib/cn";

export type ImageGridProps = { items: GalleryItem[] };

export function ImageGrid({ items }: ImageGridProps) {
  const [category, setCategory] = useState("all");
  const [open, setOpen] = useState<number | null>(null);
  const used = galleryCategories.filter((c) =>
    items.some((i) => i.category === c.value),
  );
  const shown =
    category === "all" ? items : items.filter((i) => i.category === category);

  const orphan = (i: number) => i === shown.length - 1 && i % 5 === 0;
  const photoRatio = (item: (typeof shown)[number]) => {
    if (item.height > item.width) return "aspect-[3/4]";
    if (item.width / item.height >= 1.9) return "aspect-[16/9]";
    if (item.width / item.height >= 1.5) return "aspect-[3/2]";
    return "aspect-[4/3]";
  };

  return (
    <div>
      {used.length > 1 ? (
        <div
          role="group"
          aria-label="Filter photos"
          className="mb-8 flex flex-wrap gap-2"
        >
          {[{ value: "all", label: "All" }, ...used].map((c) => (
            <button
              key={c.value}
              type="button"
              aria-pressed={category === c.value}
              onClick={() => setCategory(c.value)}
              className={cn(
                "min-h-11 rounded-control border px-4 font-medium",
                category === c.value
                  ? "border-primary bg-primary text-canvas"
                  : "border-edge text-ink hover:border-ink",
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
      ) : null}
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {shown.map((item, i) => (
          <li
            key={item.id}
            className={cn(
              "rise",
              orphan(i)
                ? "lg:col-span-6"
                : i % 5 < 2
                  ? "lg:col-span-3"
                  : "lg:col-span-2",
            )}
          >
            <button
              type="button"
              aria-label={`Open photo: ${item.alt}`}
              onClick={() => setOpen(i)}
              className="block w-full cursor-zoom-in text-left"
            >
              <Photo
                item={item}
                sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
                ratio={
                  orphan(i) ? "aspect-[4/3] lg:aspect-[16/9]" : photoRatio(item)
                }
                objectPosition={
                  item.id === "auditorium-audience"
                    ? "50% 58%"
                    : item.id === "lecture-hall-talk"
                      ? "50% 50%"
                      : "center"
                }
              />
              <Caption item={item} />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox items={shown} index={open} onChange={setOpen} />
    </div>
  );
}
