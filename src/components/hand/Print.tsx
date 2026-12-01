import Image from "next/image";
import type { GalleryItem } from "@/components/gallery/types";
import { cn } from "@/lib/cn";

export type PrintProps = {
  item: GalleryItem;
  sizes: string;
  priority?: boolean;
  ratio?: string;
  /** Tilt in degrees; a print is never perfectly straight. */
  tilt?: number;
  tape?: "top" | "corners" | "none";
  className?: string;
};

/** A real activity photograph as a paper print taped to the page. */
export function Print({
  item,
  sizes,
  priority,
  ratio = "aspect-[4/3]",
  tilt = -1.5,
  tape = "top",
  className,
}: PrintProps) {
  return (
    <div className={cn("print", className)} style={{ rotate: `${tilt}deg` }}>
      <div className={cn("relative overflow-hidden", ratio)}>
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
      {tape === "top" ? (
        <span
          aria-hidden
          className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3"
        />
      ) : null}
      {tape === "corners" ? (
        <>
          <span aria-hidden className="tape -top-2 -left-7 -rotate-45" />
          <span aria-hidden className="tape -right-7 -bottom-2 -rotate-45" />
        </>
      ) : null}
    </div>
  );
}
