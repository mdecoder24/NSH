import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

export type WordmarkProps = { onFill?: boolean };

/** Client logo (D-022): traced symbol plus the name in the approved spelling, set as a logotype. */
export function Wordmark({ onFill }: WordmarkProps) {
  return (
    <Link
      href="/"
      aria-label="NovaSkillHub"
      className="group inline-flex items-center gap-2"
    >
      <Image
        src="/images/brand/mark.svg"
        alt=""
        width={48}
        height={48}
        unoptimized
        className="size-11 transition duration-300 group-hover:scale-105 md:size-12"
      />
      <svg
        viewBox="0 0 150 30"
        aria-hidden
        className="h-7 w-35 md:h-7.5 md:w-37.5"
      >
        <text
          y={22}
          textLength={148}
          lengthAdjust="spacingAndGlyphs"
          fontSize={23}
          className={cn(
            "fill-current font-display font-extrabold",
            onFill ? "text-onfill" : "text-ink",
          )}
        >
          Nova
          <tspan className="fill-current text-fill-mentorship">Skill</tspan>
          Hub
        </text>
      </svg>
    </Link>
  );
}
