import type { CardContent } from "@/content/types";
import type { CSSProperties } from "react";
import { Scrub } from "@/components/hand/Scrub";

export type RegisterProps = { cards: CardContent[] };

/** The class register: one row each, ticked in pen as you scroll. */
export function Register({ cards }: RegisterProps) {
  return (
    <Scrub>
      <ul
        style={{ "--n": cards.length } as CSSProperties}
        className="relative border-2 border-line bg-surface shadow-card before:absolute before:inset-y-0 before:left-12 before:w-0.5 before:bg-margin md:before:left-20"
      >
        {cards.map((card, i) => (
          <li
            key={card.title}
            className="grid grid-cols-[3rem_1fr_2.75rem] items-center gap-x-4 border-b-2 border-rule py-5 pr-3 last:border-b-0 md:grid-cols-[5rem_1fr_4.5rem] md:gap-x-6 md:pr-6"
          >
            <span
              aria-hidden
              className="text-center font-hand text-h3 text-muted"
            >
              {i + 1}
            </span>
            <div className="grid gap-x-10 gap-y-1 lg:grid-cols-[1fr_1.4fr] lg:items-center">
              <h3 className="font-hand text-h3 text-primary">{card.title}</h3>
              {card.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <svg
              viewBox="0 0 64 54"
              aria-hidden
              fill="none"
              stroke="currentColor"
              strokeWidth={7}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-full overflow-visible text-danger"
            >
              <path
                d="M6 30 C11 35 17 42 21 49 C29 31 41 14 60 4"
                pathLength={1}
                className="stroke-in"
                style={{ "--i": i } as CSSProperties}
              />
            </svg>
          </li>
        ))}
      </ul>
    </Scrub>
  );
}
