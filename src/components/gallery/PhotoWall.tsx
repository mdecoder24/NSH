"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { Photo } from "@/components/gallery/Photo";
import type { GalleryItem } from "@/components/gallery/types";

export type PhotoWallProps = { items: GalleryItem[] };

/** Five photographs on a curved wall that slides slightly as the page scrolls. */
export function PhotoWall({ items }: PhotoWallProps) {
  const wall = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLUListElement>(null);
  const middle = (items.length - 1) / 2;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const move = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!wall.current || !ring.current) return;
        const box = wall.current.getBoundingClientRect();
        const progress = (box.top + box.height / 2) / window.innerHeight - 0.5;
        const shift = Math.max(-1, Math.min(1, progress)) * 5;
        ring.current.style.transform = `translateX(${shift.toFixed(2)}%)`;
      });
    };
    move();
    window.addEventListener("scroll", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", move);
    };
  }, []);

  return (
    <div ref={wall} className="wall overflow-x-clip">
      <ul ref={ring} className="wall-ring">
        {items.map((item, i) => (
          <li
            key={item.id}
            className="wall-panel"
            style={{ "--i": i - middle } as CSSProperties}
          >
            <Photo
              item={item}
              ratio="h-full"
              sizes="(min-width: 1024px) 50vw, 110vw"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
