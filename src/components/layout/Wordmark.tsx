import Link from "next/link";

/** Text wordmark until a flat logo for white backgrounds is supplied (HANDOVER Q4). */
export function Wordmark() {
  return (
    <Link
      href="/"
      className="inline-block font-display text-h3 font-extrabold text-ink"
    >
      NovaSkillHub
    </Link>
  );
}
