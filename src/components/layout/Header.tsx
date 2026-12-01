import { Container } from "@/components/layout/Container";
import { MobileNav } from "@/components/layout/MobileNav";
import { NavLink } from "@/components/layout/NavLink";
import { Wordmark } from "@/components/layout/Wordmark";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { nav } from "@/config/site";

export function Header() {
  return (
    <header className="site-header sticky top-0 z-40 border-b border-line bg-canvas">
      <Container className="flex h-18 items-center justify-between gap-4 xl:gap-6">
        <Wordmark />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-6 xl:gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  label={item.label}
                  className="py-2 text-small xl:text-body"
                />
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden lg:block">
          <ButtonLink href="/contact" className="min-h-11 px-5 py-2 text-small">
            Contact Our Team
          </ButtonLink>
        </div>
        <MobileNav />
      </Container>
      <span aria-hidden className="scroll-line" />
    </header>
  );
}
