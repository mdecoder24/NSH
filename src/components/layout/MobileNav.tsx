"use client";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { NavLink } from "@/components/layout/NavLink";
import { Wordmark } from "@/components/layout/Wordmark";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { nav } from "@/config/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const iconButton =
    "rounded-control text-ink hover:bg-mist inline-flex size-12 items-center justify-center";

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className={iconButton}
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <Menu size={24} strokeWidth={1.75} aria-hidden />
      </button>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-canvas p-4"
      >
        <div className="flex items-center justify-between">
          <Wordmark />
          <button
            type="button"
            className={iconButton}
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <X size={24} strokeWidth={1.75} aria-hidden />
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {nav.map((item, i) => (
              <li
                key={item.href}
                className="menu-item"
                style={{ "--i": i } as CSSProperties}
              >
                <NavLink
                  href={item.href}
                  label={item.label}
                  onNavigate={() => setOpen(false)}
                  className="block py-4 font-display text-h3"
                />
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink href="/contact" className="mt-6 w-full">
          Contact Our Team
        </ButtonLink>
      </dialog>
    </div>
  );
}
