import type { CSSProperties, ReactNode } from "react";
import type { GalleryItem } from "@/components/gallery/types";
import { Print } from "@/components/hand/Print";
import { Scrub } from "@/components/hand/Scrub";

export type PhotoStringProps = {
  items: GalleryItem[];
  heading: ReactNode;
  label: string;
};

/** Photos pegged on a classroom string. They travel and swing as you scroll; on a phone you swipe. */
export function PhotoString({ items, heading, label }: PhotoStringProps) {
  return (
    <section aria-label={label}>
      <Scrub className="pin pin-string">
        <div className="pin-inner flex flex-col justify-center gap-6 overflow-x-clip py-12 lg:py-6">
          {heading}
          <div
            role="region"
            aria-label={label}
            tabIndex={0}
            className="string-view"
          >
            <ul className="string-track relative pt-10 before:absolute before:inset-x-0 before:top-4 before:h-0.75 before:bg-wood">
              {items.map((item, i) => (
                <li
                  key={item.id}
                  className="relative shrink-0"
                  style={{ "--i": i } as CSSProperties}
                >
                  <span
                    aria-hidden
                    className="absolute -top-9 left-1/2 z-10 h-13 w-3.5 -translate-x-1/2 rounded-sm bg-wood shadow-card"
                  />
                  <Print
                    item={item}
                    sizes="(min-width: 1024px) 620px, 85vw"
                    tape="none"
                    tilt={i % 2 ? 1 : -1}
                    ratio="h-60 sm:h-80 lg:h-[min(26rem,46vh)]"
                    className={
                      item.height > item.width
                        ? "w-52 sm:w-66 lg:w-[min(20rem,36vh)]"
                        : "w-80 sm:w-lg lg:w-[min(38rem,68vh)]"
                    }
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Scrub>
    </section>
  );
}
