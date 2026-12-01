"use client";

import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type TiltProps = { children: ReactNode; className?: string };

/** Leans towards a mouse pointer. Touch, keyboard and reduced motion see a flat surface. */
export function Tilt({ children, className }: TiltProps) {
  function lean(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const box = el.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    el.style.setProperty("--mx", `${e.clientX - box.left}px`);
    el.style.setProperty("--my", `${e.clientY - box.top}px`);
    el.style.setProperty("--rx", `${(-y * 9).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 11).toFixed(2)}deg`);
  }
  function rest(e: PointerEvent<HTMLDivElement>) {
    e.currentTarget.style.removeProperty("--rx");
    e.currentTarget.style.removeProperty("--ry");
  }
  return (
    <div
      onPointerMove={lean}
      onPointerLeave={rest}
      className={cn("tilt", className)}
    >
      {children}
    </div>
  );
}
