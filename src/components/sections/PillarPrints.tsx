import Link from "next/link";
import { Print } from "@/components/hand/Print";
import { pillarPhotos } from "@/config/pillarPhotos";
import { pillars } from "@/config/site";

const tilts = [-2, 1.4, -1.2, 2];

/** The four pillars as captioned prints. */
export function PillarPrints() {
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
      {pillars.map((p, i) => (
        <li key={p.href} className="rise">
          <Link href={p.href} className="group block">
            <Print
              item={{ ...pillarPhotos[p.line], alt: "" }}
              sizes="(min-width: 1024px) 280px, 45vw"
              ratio="aspect-square"
              tilt={tilts[i]}
            />
            <span className="mt-5 block text-center font-hand text-h3 text-ink">
              <span className="hl-hover">{p.name}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
