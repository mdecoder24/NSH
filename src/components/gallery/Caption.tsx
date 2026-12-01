import type { GalleryItem } from "@/components/gallery/types";

export type CaptionProps = { item: GalleryItem };

const format = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** Renders only client-confirmed details; nothing is shown until they exist (HANDOVER Q5). */
export function Caption({ item }: CaptionProps) {
  if (!item.title && !item.description) return null;
  const meta = [
    item.location,
    item.date ? format.format(new Date(item.date)) : undefined,
  ]
    .filter(Boolean)
    .join(", ");
  return (
    <div className="pt-3">
      {item.title ? (
        <p className="font-display font-bold text-ink">{item.title}</p>
      ) : null}
      {meta ? <p className="text-small text-muted">{meta}</p> : null}
      {item.description ? (
        <p className="mt-1 text-small">{item.description}</p>
      ) : null}
    </div>
  );
}
