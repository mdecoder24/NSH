"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { SceneHandle } from "@/lib/scene3d/renderer";
import type { SceneName } from "@/lib/scene3d/scenes";

export type Scene3DProps = {
  name: SceneName;
  priority?: boolean;
  className?: string;
  sizes?: string;
  /** Position of the pause button. */
  controlClassName?: string;
};

/**
 * Decorative live 3D. The still render is always in the page; the renderer is fetched only when the
 * scene is on screen, and never with reduced motion, data saver or no WebGL 2 (D-019).
 */
export function Scene3D({
  name,
  priority,
  className,
  sizes = "(min-width: 1024px) 620px, 100vw",
  controlClassName = "right-2 bottom-2",
}: Scene3DProps) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const handle = useRef<SceneHandle | null>(null);
  const wanted = useRef(true);
  const visible = useRef(false);
  const [live, setLive] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = box.current;
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (
      !el ||
      connection?.saveData ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let gone = false;
    let loading = false;
    const sync = () =>
      handle.current?.setPlaying(
        wanted.current && visible.current && !document.hidden,
      );

    async function load() {
      if (loading || !canvas.current) return;
      loading = true;
      const { startScene } = await import("@/lib/scene3d/renderer");
      if (gone || !canvas.current) return;
      handle.current = startScene(canvas.current, name, {
        onFirstFrame: () => setLive(true),
        onLost: () => setLive(false),
      });
      sync();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible.current = Boolean(entry?.isIntersecting);
      if (visible.current) void load();
      sync();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      gone = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      handle.current?.destroy();
      handle.current = null;
    };
  }, [name]);

  function toggle() {
    wanted.current = paused;
    setPaused(!paused);
    handle.current?.setPlaying(wanted.current && visible.current);
  }

  return (
    <div ref={box} className={cn("relative aspect-square w-full", className)}>
      <Image
        src={`/images/illustrations/${name}.webp`}
        alt=""
        fill
        priority={priority}
        sizes={sizes}
        className={cn(
          "object-contain transition-opacity duration-300",
          live && "opacity-0",
        )}
      />
      <canvas
        ref={canvas}
        aria-hidden
        className={cn(
          "absolute inset-0 size-full cursor-grab touch-pan-y transition-opacity duration-300 active:cursor-grabbing",
          live ? "opacity-100" : "opacity-0",
        )}
      />
      {live ? (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? "Play animation" : "Pause animation"}
          className={cn(
            "btn-round absolute inline-flex size-11 items-center justify-center rounded-full border border-line bg-canvas text-ink transition hover:border-ink",
            controlClassName,
          )}
        >
          {paused ? (
            <Play size={20} strokeWidth={1.75} aria-hidden />
          ) : (
            <Pause size={20} strokeWidth={1.75} aria-hidden />
          )}
        </button>
      ) : null}
    </div>
  );
}
