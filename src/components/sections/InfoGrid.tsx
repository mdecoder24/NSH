import type { CardContent } from "@/content/types";
import type { LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";
import { lineText } from "@/config/lines";
import type { RouteLine } from "@/config/site";
import { cn } from "@/lib/cn";

export type InfoGridProps = {
  cards: CardContent[];
  icons: LucideIcon[];
  line: RouteLine;
};

/** Three-column bento. The first and last tiles widen so that every row is full. */
export function InfoGrid({ cards, icons, line }: InfoGridProps) {
  const spare = cards.length % 3;
  const style = {
    "--fill": `var(--color-fill-${line})`,
    "--onfill":
      line === "mentorship"
        ? "var(--color-onfill-dark)"
        : "var(--color-onfill)",
  } as CSSProperties;
  return (
    <ul
      style={style}
      className={cn(
        "bento grid gap-3 md:grid-cols-2 lg:grid-cols-3",
        "max-lg:md:[&>li:last-child:nth-child(odd)]:col-span-2",
        spare > 0 && "lg:[&>li:first-child]:col-span-2",
        spare === 1 && "lg:[&>li:last-child]:col-span-2",
      )}
    >
      {cards.map((card, i) => {
        const Icon = icons[i];
        return (
          <li
            key={card.title}
            className="flex flex-col rounded-card bg-mist p-7 md:p-8 lg:min-h-64"
          >
            {Icon ? (
              <Icon
                size={40}
                strokeWidth={1.5}
                aria-hidden
                className={cn("mb-8 transition-colors", lineText[line])}
              />
            ) : null}
            <h3 className="mt-auto text-h3 transition-colors">{card.title}</h3>
            {card.text.map((t) => (
              <p key={t} className="mt-2 max-w-xl">
                {t}
              </p>
            ))}
            {card.items.length ? (
              <ul className="mt-3 list-disc space-y-1 pl-5">
                {card.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
