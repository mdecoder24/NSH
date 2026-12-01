"use client";

import { Check } from "lucide-react";
import { useEffect, useRef } from "react";

export function FormSuccess() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className="enter-up rounded-card border border-line p-8 shadow-card outline-none md:p-12"
    >
      <span
        aria-hidden
        className="inline-flex size-14 items-center justify-center rounded-full bg-growth text-canvas"
      >
        <Check size={28} strokeWidth={2.5} />
      </span>
      <p className="mt-6 font-display text-h2 font-bold text-ink">Thank you</p>
      <p className="mt-2 text-lead">
        We&apos;ll get back to you within 2 working days.
      </p>
    </div>
  );
}
