import Image from "next/image";
import type { GalleryItem } from "@/components/gallery/types";
import { cn } from "@/lib/cn";

export type PhotoProps = {
  item: GalleryItem;
  sizes: string;
  priority?: boolean;
  ratio?: string;
  className?: string;
  objectPosition?: string;
};

/** A real activity photograph held in a fixed aspect ratio. */
export function Photo({
  item,
  sizes,
  priority,
  ratio = "aspect-[4/3]",
  className,
  objectPosition = "center",
}: PhotoProps) {
  return (
    <div
      className={cn(
        "photo relative isolate overflow-hidden rounded-card border border-edge/60 bg-mist shadow-card",
        ratio,
        className,
      )}
    >
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes={sizes}
        priority={priority}
        decoding="async"
        className="object-cover"
        style={{ objectPosition }}
      />
    </div>
  );
}
