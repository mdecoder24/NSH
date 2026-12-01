import { Caption } from "@/components/gallery/Caption";
import { Photo } from "@/components/gallery/Photo";
import type { GalleryItem } from "@/components/gallery/types";

export type FeaturedImageProps = { item: GalleryItem; priority?: boolean };

export function FeaturedImage({ item, priority }: FeaturedImageProps) {
  return (
    <figure>
      <Photo
        item={item}
        priority={priority}
        ratio="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9]"
        sizes="(min-width: 1280px) 1232px, (min-width: 768px) 90vw, 100vw"
        objectPosition={
          item.id === "auditorium-audience" ? "50% 58%" : "center"
        }
      />
      <figcaption>
        <Caption item={item} />
      </figcaption>
    </figure>
  );
}
