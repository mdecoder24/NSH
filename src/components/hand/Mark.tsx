import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

const shapes = {
  underline: ["M2 9 C60 2 120 4 198 7", "M30 16 C84 11 130 12 176 14"],
  wave: [
    "M2 9 C22 -2 34 20 54 9 C74 -2 86 20 106 9 C126 -2 138 20 158 9 C174 1 186 12 198 8",
  ],
  circle: [
    "M60 3 C18 4 -2 20 3 38 C8 58 70 64 122 60 C176 56 202 42 197 24 C192 6 130 -1 48 8",
  ],
};

export type MarkProps = {
  kind: keyof typeof shapes;
  children: ReactNode;
  /** Draws on load after this many steps; otherwise with the scroll. */
  delay?: number;
  className?: string;
};

/** Words with a pen mark drawn under or around them. */
export function Mark({ kind, children, delay, className }: MarkProps) {
  const circle = kind === "circle";
  return (
    <span className={cn("relative inline-block", className)}>
      <svg
        aria-hidden
        viewBox={circle ? "0 0 200 64" : "0 0 200 18"}
        preserveAspectRatio="none"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        className={cn(
          "pointer-events-none absolute overflow-visible text-accent",
          circle
            ? "-inset-x-4 -inset-y-1 h-[calc(100%+0.75rem)] w-[calc(100%+2rem)]"
            : "inset-x-0 top-[92%] h-[0.28em] w-full",
        )}
      >
        {shapes[kind].map((d, i) => (
          <path
            key={d}
            d={d}
            strokeWidth={circle ? 4 : 6}
            vectorEffect="non-scaling-stroke"
            className={delay === undefined ? "wipe-in" : "wipe-load"}
            style={{ "--i": (delay ?? 0) + i, "--n": 2 } as CSSProperties}
          />
        ))}
      </svg>
      <span className="relative">{children}</span>
    </span>
  );
}
