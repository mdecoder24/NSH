export type OutroProps = { lines: string[] };

/** Closing thought of a section. */
export function Outro({ lines }: OutroProps) {
  if (!lines.length) return null;
  return (
    <div className="rise mt-8 max-w-4xl space-y-2">
      {lines.map((p) => (
        <p key={p} className="font-display text-h3 font-bold text-ink">
          {p}
        </p>
      ))}
    </div>
  );
}
