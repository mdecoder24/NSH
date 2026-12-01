"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { Caption } from "@/components/gallery/Caption";
import type { GalleryItem } from "@/components/gallery/types";

export type LightboxProps = {
  items: GalleryItem[];
  index: number | null;
  onChange: (index: number | null) => void;
};

export function Lightbox({ items, index, onChange }: LightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const startX = useRef<number | null>(null);
  const item = index === null ? undefined : items[index];

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (item && !el.open) el.showModal();
    if (!item && el.open) el.close();
  }, [item]);

  function step(delta: number) {
    if (index !== null) onChange((index + delta + items.length) % items.length);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  }

  const control =
    "rounded-full border border-line bg-canvas transition text-ink hover:bg-primary hover:text-canvas inline-flex size-12 items-center justify-center";

  return (
    <dialog
      ref={dialog}
      onClose={() => onChange(null)}
      onKeyDown={onKeyDown}
      aria-label="Photo viewer"
      className="m-0 h-dvh max-h-none w-full max-w-none bg-canvas p-4 md:p-8"
    >
      <div className="flex h-full flex-col gap-4">
        <div className="flex justify-end">
          <button
            type="button"
            aria-label="Close photo viewer"
            className={control}
            onClick={() => onChange(null)}
          >
            <X size={24} strokeWidth={1.75} aria-hidden />
          </button>
        </div>
        <div
          className="relative min-h-0 flex-1 touch-pan-y"
          onPointerDown={(e) => {
            startX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            const moved =
              startX.current === null ? 0 : e.clientX - startX.current;
            startX.current = null;
            if (Math.abs(moved) > 48) step(moved < 0 ? 1 : -1);
          }}
        >
          {item ? (
            <Image
              key={item.id}
              src={item.src}
              alt={item.alt}
              fill
              sizes="100vw"
              draggable={false}
              decoding="async"
              className="object-contain"
            />
          ) : null}
        </div>
        <div className="flex items-center justify-between gap-4">
          <div aria-live="polite" className="text-small text-muted">
            {item && index !== null ? (
              <>
                <span>
                  {index + 1} / {items.length}
                </span>
                <Caption item={item} />
              </>
            ) : null}
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              aria-label="Previous photo"
              className={control}
              onClick={() => step(-1)}
            >
              <ArrowLeft size={24} strokeWidth={1.75} aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              className={control}
              onClick={() => step(1)}
            >
              <ArrowRight size={24} strokeWidth={1.75} aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
