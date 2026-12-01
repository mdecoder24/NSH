"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

export type NavLinkProps = {
  href: string;
  label: string;
  className?: string;
  onNavigate?: () => void;
};

export function NavLink({ href, label, className, onNavigate }: NavLinkProps) {
  const active = usePathname() === href;
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "nav-link font-medium text-ink decoration-accent decoration-[3px] underline-offset-[10px] hover:text-primary",
        active && "text-primary max-lg:underline",
        className,
      )}
    >
      {label}
    </Link>
  );
}
