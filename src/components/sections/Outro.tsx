import { Highlight } from "@/components/hand/Highlight";

export type OutroProps = { lines: string[] };

/** Closing thought of a section, gone over with a highlighter. */
export function Outro({ lines }: OutroProps) {
  if (!lines.length) return null;
  return (
    <div className="mt-10 max-w-4xl space-y-3">
      {lines.map((p) => (
        <Highlight
          key={p}
          className="font-display text-h3 leading-relaxed font-bold text-ink"
        >
          {p}
        </Highlight>
      ))}
    </div>
  );
}
