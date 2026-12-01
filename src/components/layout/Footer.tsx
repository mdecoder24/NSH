import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ContactDetails } from "@/components/layout/ContactDetails";
import { Wordmark } from "@/components/layout/Wordmark";
import { nav, pillars, site } from "@/config/site";

const more = [
  ...nav.filter((n) => ["/about", "/activities"].includes(n.href)),
  { label: "Become a Mentor", href: "/become-a-mentor" },
  { label: "Join SkillUp Circle", href: "/join" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
];

export function Footer() {
  const heading = "mb-3 text-h4";
  const link = "inline-block py-1.5 underline-offset-4 hover:underline";
  return (
    <footer className="panel bg-fill-economy">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1.2fr_1fr_1.5fr]">
        <div>
          <Wordmark onFill />
          <p className="mt-4 max-w-xs">{site.tagline}</p>
        </div>
        <nav aria-label="Our pillars">
          <h2 className={heading}>Our pillars</h2>
          <ul>
            {pillars.map((p) => (
              <li key={p.href}>
                <Link className={link} href={p.href}>
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Explore">
          <h2 className={heading}>Explore</h2>
          <ul>
            {more.map((m) => (
              <li key={m.href}>
                <Link className={link} href={m.href}>
                  {m.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className={heading}>Get in Touch</h2>
          <ContactDetails onFill />
        </div>
      </Container>
      <Container className="border-t border-onfill/20 py-6 text-small">
        © NovaSkillHub
      </Container>
    </footer>
  );
}
