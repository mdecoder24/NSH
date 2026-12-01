import Image from "next/image";
import type { GalleryItem } from "@/components/gallery/types";
import { cn } from "@/lib/cn";

export type PhotoProps = {
  item: GalleryItem;
  sizes: string;
  priority?: boolean;
  ratio?: string;
  className?: string;
};

/** A real activity photograph held in a fixed aspect ratio. */
export function Photo({
  item,
  sizes,
  priority,
  ratio = "aspect-[4/3]",
  className,
}: PhotoProps) {
  return (
    <div
      className={cn(
        "photo relative overflow-hidden rounded-card bg-mist",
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
        className="object-cover"
      />
    </div>
  );
}
