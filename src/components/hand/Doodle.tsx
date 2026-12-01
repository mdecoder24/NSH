import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

const drawings = {
  book: [
    "M80 40 C62 25 34 23 14 31 L15 105 C36 96 62 99 80 113 C98 98 124 96 146 104 L145 30 C126 22 98 25 80 40",
    "M80 40 L81 112",
    "M28 50 C42 45 55 47 67 54",
    "M28 68 C42 63 55 65 67 72",
    "M93 54 C105 47 118 45 132 50",
    "M93 72 C105 65 118 63 132 68",
    "M80 4 L80 20",
    "M54 9 L61 23",
    "M106 9 L99 23",
  ],
  talk: [
    "M44 62 C32 62 25 71 26 81 C27 91 35 98 45 97 C56 96 62 88 61 79 C60 69 54 62 43 62",
    "M14 126 C17 99 72 98 75 125",
    "M117 62 C105 62 98 71 99 81 C100 91 108 98 118 97 C129 96 135 88 134 79 C133 69 127 62 116 62",
    "M87 126 C90 99 145 98 148 125",
    "M58 9 C78 5 108 6 126 10 C129 20 128 32 125 41 C118 43 108 43 101 43 L90 56 L87 43 C77 43 66 43 59 40 C55 30 55 19 58 9",
    "M70 20 C82 18 100 18 113 20",
    "M70 30 C80 29 90 29 100 30",
  ],
  ring: [
    "M80 16 C118 15 140 40 139 68 C138 100 112 122 79 121 C46 120 21 97 22 66 C23 38 46 17 82 16",
    "M80 8 C71 8 70 24 80 24 C90 24 90 8 79 8",
    "M130 34 C121 34 120 50 130 50 C140 50 140 34 129 34",
    "M136 90 C127 90 126 106 136 106 C146 106 146 90 135 90",
    "M80 113 C71 113 70 129 80 129 C90 129 90 113 79 113",
    "M26 90 C17 90 16 106 26 106 C36 106 36 90 25 90",
    "M28 34 C19 34 18 50 28 50 C38 50 38 34 27 34",
    "M80 24 L130 92",
    "M30 50 L126 98",
    "M128 50 L34 94",
  ],
  growth: [
    "M18 8 C16 46 19 88 18 117 C62 119 110 115 152 117",
    "M28 102 C50 98 57 70 77 74 C98 78 104 41 139 21",
    "M117 20 L140 20 L137 43",
    "M118 62 C103 62 97 73 98 84 C99 96 108 103 119 102 C131 101 138 92 137 81 C136 70 128 62 117 62",
    "M109 74 H127",
    "M109 82 H127",
    "M110 74 C125 73 125 90 110 89 L123 97",
  ],
} as const;

export type DoodleKind = keyof typeof drawings;
export type DoodleProps = { kind: DoodleKind; className?: string };

/** A pen sketch that draws itself with --p, one stroke after another. */
export function Doodle({ kind, className }: DoodleProps) {
  const strokes = drawings[kind];
  return (
    <svg
      viewBox="0 0 160 134"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("overflow-visible", className)}
      style={{ "--n": strokes.length + 1 } as CSSProperties}
    >
      {strokes.map((d, i) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          className="stroke-in"
          style={{ "--i": i } as CSSProperties}
        />
      ))}
    </svg>
  );
}
