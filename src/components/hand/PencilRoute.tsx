"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pencil } from "@/components/hand/Pencil";
import { lineText } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";
import { onScroll, reducedMotion } from "@/lib/onScroll";

export type PencilRouteProps = {
  children: ReactNode;
  line: RouteLine;
  className?: string;
};

type Drawing = { d: string; width: number; height: number };

/** Draws a pencil line through every [data-anchor] inside it as the page scrolls. */
export function PencilRoute({ children, line, className }: PencilRouteProps) {
  const root = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const pencil = useRef<SVGGElement>(null);
  const [drawing, setDrawing] = useState<Drawing>();

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const anchors = [...el.querySelectorAll<HTMLElement>("[data-anchor]")];
      const points = anchors
        .filter((a) => a.getClientRects().length)
        .map((a) => {
          const r = a.getBoundingClientRect();
          return {
            x: Math.round(r.left - box.left + r.width / 2),
            y: Math.round(r.top - box.top + r.height / 2),
            swing: Number(a.dataset.swing ?? 0),
          };
        });
      let d = "";
      points.forEach((b, i) => {
        const a = points[i - 1];
        if (!a) {
          d = `M${b.x} ${b.y}`;
          return;
        }
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const reach = a.swing * box.width;
        const C = (...n: number[]) => ` C${n.map(Math.round).join(" ")}`;
        if (reach) {
          // A wide hand-drawn S that leaves and arrives vertically.
          const r = a.x + reach;
          const l = b.x - reach;
          d +=
            C(a.x, a.y + dy * 0.22, r, a.y + dy * 0.08, r, a.y + dy * 0.34) +
            C(r, a.y + dy * 0.6, l, a.y + dy * 0.4, l, a.y + dy * 0.66) +
            C(l, a.y + dy * 0.92, b.x, a.y + dy * 0.78, b.x, b.y);
        } else if (Math.abs(dx) > Math.abs(dy)) {
          d += C(a.x + dx * 0.4, a.y + 16, a.x + dx * 0.6, b.y + 20, b.x, b.y);
        } else {
          d += C(
            a.x - 12,
            a.y + dy * 0.45,
            b.x + 12,
            b.y - dy * 0.45,
            b.x,
            b.y,
          );
        }
      });
      setDrawing({
        d,
        width: Math.round(box.width),
        height: Math.round(box.height),
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = root.current;
    const line = path.current;
    const tip = pencil.current;
    if (!el || !line || !tip || !drawing?.d) return;
    const anchors = [...el.querySelectorAll<HTMLElement>("[data-anchor]")];
    if (reducedMotion()) {
      anchors.forEach((a) => (a.dataset.reached = ""));
      tip.style.display = "none";
      return;
    }
    const total = line.getTotalLength();
    const samples = Array.from({ length: 161 }, (_, i) => {
      const { x, y } = line.getPointAtLength((total * i) / 160);
      return { x, y };
    });
    const down = (samples[160]?.y ?? 0) - (samples[0]?.y ?? 0) > 200;
    const box = el.getBoundingClientRect();
    const reach = anchors.map((a) => {
      const r = a.getBoundingClientRect();
      const x = r.left - box.left + r.width / 2;
      const y = r.top - box.top + r.height / 2;
      let best = 0;
      let gap = Infinity;
      samples.forEach((s, i) => {
        const g = Math.hypot(s.x - x, s.y - y);
        if (g < gap) {
          gap = g;
          best = i;
        }
      });
      return best / 160;
    });
    return onScroll(() => {
      const { top, height } = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p: number;
      if (down) {
        const y = vh * 0.66 - top;
        const i = samples.findIndex((s) => s.y > y);
        p = i < 0 ? 1 : Math.max(0, i - 1) / 160;
        const a = samples[i - 1];
        const b = samples[i];
        if (a && b) p += (y - a.y) / Math.max(1, b.y - a.y) / 160;
      } else {
        p = (vh * 0.88 - top) / (height + vh * 0.3);
      }
      p = Math.min(1, Math.max(0, p));
      line.style.strokeDashoffset = String(1 - p);
      const at = line.getPointAtLength(total * p);
      tip.style.transform = `translate(${at.x}px, ${at.y}px)`;
      tip.style.opacity = p > 0.002 && p < 0.998 ? "1" : "0";
      anchors.forEach((a, i) =>
        a.toggleAttribute("data-reached", p + 0.012 >= (reach[i] ?? 0)),
      );
    });
  }, [drawing]);

  return (
    <div ref={root} className={cn("relative", className)}>
      {drawing?.d ? (
        <svg
          aria-hidden
          width={drawing.width}
          height={drawing.height}
          className={cn(
            "pointer-events-none absolute inset-0 overflow-visible",
            lineText[line],
          )}
        >
          <path
            d={drawing.d}
            fill="none"
            stroke="var(--color-rule)"
            strokeWidth={3}
            strokeDasharray="2 12"
            strokeLinecap="round"
          />
          <path
            ref={path}
            className="pencil-line"
            d={drawing.d}
            pathLength={1}
            fill="none"
            stroke="currentColor"
            strokeWidth={5}
            strokeDasharray="1 1.1"
            strokeLinecap="round"
          />
          <g ref={pencil} opacity={0}>
            <Pencil />
          </g>
        </svg>
      ) : null}
      {children}
    </div>
  );
}
