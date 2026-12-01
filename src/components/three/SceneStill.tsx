"use client";

import { useEffect, useRef } from "react";
import type { SceneName } from "@/lib/scene3d/scenes";

export type SceneStillProps = { name: SceneName };

/** Development only: draws one frame so the still renders can be captured. */
export function SceneStill({ name }: SceneStillProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let stop = () => {};
    void import("@/lib/scene3d/renderer").then(({ startScene }) => {
      const handle =
        canvas.current && startScene(canvas.current, name, { still: true });
      if (handle) stop = handle.destroy;
    });
    return () => stop();
  }, [name]);
  return (
    <canvas
      ref={canvas}
      id={`still-${name}`}
      className={name === "bharat" ? "h-150 w-240" : "size-160"}
    />
  );
}
