"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type RevealProps = { children: ReactNode; className?: string };

/** Fade and rise once on scroll. Content stays visible without JS and with reduced motion. */
export function Reveal({ children, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (reduced || !ref.current) return;
    if (ref.current.getBoundingClientRect().top > window.innerHeight)
      setArmed(true);
  }, [reduced]);

  return (
    <div
      ref={ref}
      className={cn(
        armed && (inView ? "reveal-shown" : "reveal-hidden"),
        className,
      )}
    >
      {children}
    </div>
  );
}
