"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { onScroll, reducedMotion } from "@/lib/onScroll";

export type ScrubProps = {
  children: ReactNode;
  as?: "div" | "span";
  className?: string;
};

/**
 * Writes scroll progress (0 to 1) to --p for CSS to draw with. Boxes much taller than the
 * screen count as pinned scenes. Without JS or with reduced motion, --p stays unset and
 * the CSS fallbacks show the finished drawing.
 */
export function Scrub({ children, as: Tag = "div", className }: ScrubProps) {
  const box = useRef<HTMLDivElement & HTMLSpanElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || reducedMotion()) return;
    return onScroll(() => {
      const { top, height } = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p =
        el.matches(".pin") && getComputedStyle(el).getPropertyValue("--pinned")
          ? (72 - top) / (height - vh + 72)
          : (vh * 0.9 - top) / (Math.min(height, vh) + vh * 0.15);
      el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
    });
  }, []);

  return (
    <Tag ref={box} className={className}>
      {children}
    </Tag>
  );
}
