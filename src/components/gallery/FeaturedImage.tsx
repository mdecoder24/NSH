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
        className="drift"
        ratio="aspect-[4/3] md:aspect-[21/9]"
        sizes="(min-width: 1280px) 1232px, 100vw"
      />
      <figcaption>
        <Caption item={item} />
      </figcaption>
    </figure>
  );
}
