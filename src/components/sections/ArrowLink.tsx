import { ArrowRight } from "lucide-react";
import Link from "next/link";

export type ArrowLinkProps = { href: string; children: string };

export function ArrowLink({ href, children }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className="group nav-link inline-flex items-center gap-2 py-2 font-display font-semibold text-primary"
    >
      {children}
      <ArrowRight
        size={20}
        strokeWidth={1.75}
        aria-hidden
        className="transition group-hover:translate-x-1"
      />
    </Link>
  );
}
