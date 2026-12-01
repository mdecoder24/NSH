import Link from "next/link";
import type { ReactNode } from "react";
import { buttonStyles, type ButtonVariant } from "@/components/ui/buttonStyles";

export type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({
  href,
  variant,
  className,
  children,
}: ButtonLinkProps) {
  return (
    <Link href={href} className={buttonStyles(variant, className)}>
      {children}
    </Link>
  );
}
