import Image from "next/image";
import Link from "next/link";

/** Client logo (D-022): traced symbol plus the name in the approved spelling, set as a logotype. */
export function Wordmark() {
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
          className="fill-current font-display font-extrabold text-ink"
        >
          Nova
          <tspan className="fill-current text-accent">Skill</tspan>
          Hub
        </text>
      </svg>
    </Link>
  );
}
